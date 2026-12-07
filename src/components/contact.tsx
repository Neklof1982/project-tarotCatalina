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

    const [submitted, setSubmitted] = useState(false)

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
        <div className="mt-8 mb-6">
            <h2 className="text-3xl font-semibold text-center mb-6" id="contact">Contacto</h2>
            <h3 className="text-xl text-gray-400 text-center mb-6">Ponte en contacto conmigo</h3>
            <div className="mt-8 col-spam-2 ">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 border-slate-400 border-2 rounded-lg p-10">
                        <div hidden>
                            <label htmlFor="contact-website">Sitio web</label>
                            <input id="contact-website" type="text" autoComplete="off" tabIndex={-1} {...form.register("website")} />
                        </div>
                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="Tu nombre" aria-label="Tu nombre" autoComplete="name" maxLength={contactLimits.username} {...field} className="dark:bg-slate-800" />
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
                                    <FormControl>
                                        <Input type="email" placeholder="Tu e-mail" aria-label="Tu correo electrónico" autoComplete="email" maxLength={contactLimits.email} {...field} className="dark:bg-slate-800" />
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
                                    <FormControl>
                                        <Textarea placeholder="Escribe tu mensaje" aria-label="Tu mensaje" maxLength={contactLimits.message} {...field} className="dark:bg-slate-800" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="acceptPolicy"
                            render={({ field }) => (
                                <FormItem className="flex items-start space-x-3 space-y-0">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel className="text-sm">
                                            Acepto las <a href="/privacy" className="text-blue-400">políticas de privacidad</a>
                                        </FormLabel>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? "Enviando…" : "Enviar"}
                        </Button>

                        {form.formState.errors.root?.server?.message && (
                            <p role="alert" className="text-center text-red-600">
                                {form.formState.errors.root.server.message}
                            </p>
                        )}

                        {submitted && (
                            <p role="status" className="text-center border-2 border-purple p-6 mt-6">
                                Mensaje enviado con éxito
                            </p>
                        )}
                    </form>
                </Form>
            </div>
        </div>
    );
}

export default Contact;
