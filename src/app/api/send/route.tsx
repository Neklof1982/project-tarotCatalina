import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { contactSchema } from "@/lib/contact";

const maxBodyBytes = 16 * 1024;
const limitWindowMs = 10 * 60 * 1000;
const attemptsPerClient = 5;
const attemptsPerInstance = 60;
const attempts = new Map<string, number>();
let windowExpires = 0;
let totalAttempts = 0;

const responseHeaders = { "Cache-Control": "no-store" };
const sendError = "No se pudo enviar el mensaje. Inténtalo más tarde.";
const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function errorResponse(error: string, status: number) {
  return Response.json({ error }, { status, headers: responseHeaders });
}

function permittedOrigin(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  try {
    const source = new URL(origin);
    const destination = new URL(request.url);
    // Next.js can rewrite the request URL to its internal host behind a proxy.
    const requestHost = request.headers.get("host")?.toLowerCase() ?? destination.host;
    return source.host === requestHost &&
      (source.protocol === destination.protocol || source.protocol === "https:");
  } catch {
    return false;
  }
}

async function readBody(request: Request) {
  if (Number(request.headers.get("content-length")) > maxBodyBytes) {
    return null;
  }
  if (!request.body) {
    return "";
  }

  const reader = request.body.getReader();
  const data = new Uint8Array(maxBodyBytes);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        return new TextDecoder("utf-8", { fatal: true }).decode(data.subarray(0, length));
      }
      if (length + value.byteLength > maxBodyBytes) {
        await reader.cancel().catch(() => undefined);
        return null;
      }
      data.set(value, length);
      length += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
}

function checkRateLimit(request: Request, email: string, apiKey: string) {
  const now = Date.now();
  if (now >= windowExpires) {
    attempts.clear();
    windowExpires = now + limitWindowMs;
    totalAttempts = 0;
  }

  const netlifyIp = request.headers.get("x-nf-client-connection-ip") ?? "";
  const client = process.env.NETLIFY === "true" && isIP(netlifyIp)
    ? netlifyIp
    : createHmac("sha256", apiKey).update(email.toLowerCase()).digest("hex");
  const previous = attempts.get(client) ?? 0;
  if (previous >= attemptsPerClient || totalAttempts >= attemptsPerInstance) {
    return Math.ceil((windowExpires - now) / 1000);
  }
  attempts.set(client, previous + 1);
  totalAttempts += 1;
  return 0;
}

export async function POST(request: Request) {
  if (!permittedOrigin(request)) {
    return errorResponse("Origen no permitido.", 403);
  }
  const mediaType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return errorResponse("El formulario debe enviarse como JSON.", 415);
  }

  let data: unknown;
  try {
    const body = await readBody(request);
    if (body === null) {
      return errorResponse("El formulario supera el tamaño permitido.", 413);
    }
    data = JSON.parse(body);
  } catch {
    return errorResponse("El formulario contiene datos inválidos.", 400);
  }

  const form = contactSchema.safeParse(data);
  if (!form.success) {
    return errorResponse("Revisa los datos del formulario y acepta la política de privacidad.", 400);
  }
  const { username, email, message, website } = form.data;
  if (website) {
    return Response.json({ success: true }, { status: 202, headers: responseHeaders });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  const from = contactSchema.shape.email.safeParse(process.env.BREVO_FROM_EMAIL);
  const to = contactSchema.shape.email.safeParse(process.env.CONTACT_TO_EMAIL);
  if (!apiKey || !from.success || !to.success) {
    console.error("[contact] Brevo contact configuration is missing or invalid");
    return errorResponse(sendError, 503);
  }
  const retryAfter = checkRateLimit(request, email, apiKey);
  if (retryAfter) {
    return Response.json({ error: "Demasiados intentos. Espera unos minutos." }, {
      status: 429,
      headers: { ...responseHeaders, "Retry-After": String(retryAfter) },
    });
  }

  try {
    const textContent = `Nombre: ${username}\nCorreo de contacto: ${email}\n\n${message}`;
    const escapedContent = textContent.replace(/[&<>"']/g, (character) => htmlEntities[character]);
    const payload = {
      sender: { name: "Tarot de Cata", email: from.data },
      to: [{ email: to.data }],
      subject: "Cita de Tarot con Cata",
      textContent,
      htmlContent: `<pre style="white-space: pre-wrap">${escapedContent}</pre>`,
    };

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });

    await response.body?.cancel().catch(() => undefined);
    if (!response.ok) {
      console.error("[contact] Brevo rejected the request", response.status);
      return errorResponse(sendError, 502);
    }

    return Response.json({ success: true }, { status: 202, headers: responseHeaders });
  } catch {
    console.error("[contact] Brevo request failed");
    return errorResponse(sendError, 502);
  }
}
