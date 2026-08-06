"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { contactoSchema, type ContactoFormValues } from "@/schemas/contacto-schema";

const MOTIVOS: { value: ContactoFormValues["motivo"]; label: string }[] = [
  { value: "compra", label: "Antes de comprar" },
  { value: "cambio-garantia", label: "Cambio o garantía" },
  { value: "despacho", label: "Despacho de mi pedido" },
  { value: "otro", label: "Otro" },
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const form = useForm<ContactoFormValues>({
    resolver: zodResolver(contactoSchema),
    defaultValues: { nombre: "", email: "", motivo: "compra", mensaje: "" },
  });

  function onSubmit() {
    setSent(true);
    form.reset();
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-3 rounded border border-olive/25 bg-olive/5 px-6 py-12 text-center" role="status">
        <CheckCircle2 className="h-8 w-8 text-olive" aria-hidden="true" />
        <p className="text-sm font-medium text-ink">Recibimos tu mensaje.</p>
        <p className="text-sm text-smoke">Te respondemos dentro de 1 día hábil al correo que nos dejaste.</p>
        <Button type="button" variant="outline" size="sm" onClick={() => setSent(false)}>
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="nombre"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="contacto-nombre">Nombre</FormLabel>
                <FormControl>
                  <Input id="contacto-nombre" autoComplete="name" placeholder="Tu nombre" {...field} />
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
                <FormLabel htmlFor="contacto-email">Correo electrónico</FormLabel>
                <FormControl>
                  <Input id="contacto-email" type="email" autoComplete="email" placeholder="tu@correo.cl" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="motivo"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="contacto-motivo">Motivo</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="contacto-motivo">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MOTIVOS.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mensaje"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="contacto-mensaje">Mensaje</FormLabel>
              <FormControl>
                <Textarea id="contacto-mensaje" placeholder="Cuéntanos en qué te podemos ayudar…" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" variant="primary" size="lg" className="w-fit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Enviando…" : "Enviar mensaje"}
        </Button>
      </form>
    </Form>
  );
}
