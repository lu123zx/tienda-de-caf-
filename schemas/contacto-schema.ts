import { z } from "zod";

export const contactoSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre completo"),
  email: z.string().trim().min(1, "Ingresa tu correo electrónico").email("El correo necesita un @ y un dominio válido"),
  motivo: z.enum(["compra", "cambio-garantia", "despacho", "otro"], {
    error: "Elige un motivo de contacto",
  }),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más, al menos 10 caracteres").max(600, "Máximo 600 caracteres"),
});

export type ContactoFormValues = z.infer<typeof contactoSchema>;
