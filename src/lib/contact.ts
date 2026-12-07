import { z } from "zod";

export const contactLimits = {
  username: 50,
  email: 254,
  message: 2000,
};

export const contactSchema = z.object({
  username: z.string().trim()
    .min(2, "El nombre debe tener al menos dos caracteres")
    .max(contactLimits.username, "El nombre puede tener hasta 50 caracteres"),
  email: z.string().trim()
    .max(contactLimits.email, "El correo electrónico es demasiado largo")
    .pipe(z.email("Introduce un correo electrónico válido")),
  message: z.string().trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(contactLimits.message, "El mensaje puede tener hasta 2000 caracteres"),
  acceptPolicy: z.boolean()
    .refine((accepted) => accepted, "Debes aceptar la política de privacidad"),
  website: z.string().max(256).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
