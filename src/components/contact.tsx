"use client"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { contactLimits, contactSchema, type ContactFormData } from "@/lib/contact";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { Checkbox } from "./ui/checkbox";

const Contact = () => {
    const [ready, setReady] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    useEffect(() => {
        setReady(true)
    }, [])

    useEffect(() => {
        if (submitted) {
            const timer = setTimeout(() => setSubmitted(false), 5000)
            return () => clearTimeout(timer)
        }
    }, [submitted])

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            username: "",
            email: "",
            message: "",
            acceptPolicy: false,
            website: "",
        },
    })

    const onSubmit = async (values: ContactFormData) => {
        setSubmitted(false)
        form.clearErrors("root.server")
        const errorMessage = "No se pudo enviar el mensaje. Inténtalo más tarde."
        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values)
            })
            if (response.ok) {
                setSubmitted(true)
                form.reset()
                return
            }
            const message = response.status === 429
                ? "Demasiados intentos. Espera unos minutos antes de volver a enviar."
                : errorMessage
            form.setError("root.server", { message })
        } catch {
            form.setError("root.server", { message: errorMessage })
        }
    }

    return (
        <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-2xl min-w-0">
            <h2 id="contact-title" className="mb-3 text-center text-3xl font-semibold sm:text-4xl">Contacto</h2>
            <p className="mb-7 text-center text-lg text-foreground/75">Ponte en contacto conmigo</p>
            <div>
                <Form {...form}>
                    <form action="/api/send" method="post" onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 rounded-2xl border border-border bg-card p-4 sm:p-6 md:p-8">
                        <noscript>
                            <p>Activa JavaScript para enviar el formulario.</p>
                        </noscript>
                        <div hidden>
                            <label htmlFor="contact-website">Sitio web</label>
                            <input id="contact-website" type="text" autoComplete="off" tabIndex={-1} {...form.register("website")} />
                        </div>
                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                        <FormLabel>Tu nombre</FormLabel>
                                    <FormControl>
                                            <Input autoComplete="name" maxLength={contactLimits.username} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                        <FormLabel>Tu correo electrónico</FormLabel>
                                    <FormControl>
                                            <Input type="email" autoComplete="email" maxLength={contactLimits.email} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                        <FormLabel>Tu mensaje</FormLabel>
                                    <FormControl>
                                            <Textarea maxLength={contactLimits.message} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="acceptPolicy"
                            render={({ field }) => (
                                    <FormItem>
                                        <div className="flex items-start gap-3">
                                            <FormControl>
                                                <Checkbox className="mt-1" checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} />
                                            </FormControl>
                                            <FormLabel className="inline text-sm leading-6">
                                                Acepto la <a href="/privacy" className="text-[#4b1248] underline dark:text-amber-200">política de privacidad</a>
                                        </FormLabel>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="tarot-button min-h-11 px-6" disabled={!ready || form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? "Enviando…" : "Enviar"}
                        </Button>

                        {form.formState.errors.root?.server?.message && (
                            <p role="alert" className="text-center text-red-600">
                                {form.formState.errors.root.server.message}
                            </p>
                        )}

                        {submitted && (
                            <p role="status" className="text-center border-2 border-purple p-6 mt-6">
                                Solicitud aceptada. El correo está pendiente de entrega.
                            </p>
                        )}
                    </form>
                </Form>
            </div>
        </section>
    );
}

export default Contact;
