import { z } from "zod";
import { isValidRut } from "@/lib/rut";

export const checkoutSchema = z
  .object({
    nombre: z.string().trim().min(2, "Ingresa tu nombre completo"),
    email: z.string().trim().min(1, "Ingresa tu correo electrónico").email("El correo necesita un @ y un dominio válido"),
    telefono: z
      .string()
      .trim()
      .regex(/^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/, "Ingresa un celular chileno válido, ej: +56 9 1234 5678"),
    rut: z.string().trim().min(1, "Ingresa tu RUT").refine(isValidRut, "El RUT ingresado no es válido, revisa el dígito verificador"),
    metodoEntrega: z.enum(["retiro", "despacho"], { error: "Elige retiro en tienda o despacho" }),
    regionCode: z.string().optional(),
    comuna: z.string().optional(),
    direccion: z.string().optional(),
    depto: z.string().optional(),
    metodoPago: z.enum(["webpay", "mercadopago", "transferencia"], {
      error: "Elige un medio de pago",
    }),
    comentario: z.string().max(300, "El comentario no puede superar los 300 caracteres").optional(),
  })
  .superRefine((data, ctx) => {
    if (data.metodoEntrega === "despacho") {
      if (!data.regionCode) {
        ctx.addIssue({ code: "custom", path: ["regionCode"], message: "Selecciona tu región" });
      }
      if (!data.comuna) {
        ctx.addIssue({ code: "custom", path: ["comuna"], message: "Selecciona tu comuna" });
      }
      if (!data.direccion || data.direccion.trim().length < 4) {
        ctx.addIssue({ code: "custom", path: ["direccion"], message: "Ingresa tu dirección de despacho" });
      }
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
