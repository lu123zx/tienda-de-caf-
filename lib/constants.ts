export const FREE_SHIPPING_THRESHOLD = 49990;

export const WARRANTY_MONTHS = 12;

export const RM_DESPACHO_LABEL = "24-48 horas hábiles en la Región Metropolitana";

export const STORE_PICKUP = {
  name: "Hora Punta — Tienda Providencia",
  address: "Av. Providencia 1670, local 12, Providencia, Región Metropolitana",
  hours: "Lunes a viernes de 10:00 a 19:00 · Sábado de 10:00 a 14:00",
  readyForPickupHours: "2 horas hábiles",
} as const;

export type PaymentMethodId = "webpay" | "mercadopago" | "transferencia";

export interface PaymentMethodInfo {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: "webpay",
    label: "Webpay Plus",
    description: "Débito o crédito con hasta 3 cuotas sin interés en productos participantes.",
  },
  {
    id: "mercadopago",
    label: "Mercado Pago",
    description: "Paga con tu cuenta, tarjeta o dinero disponible en Mercado Pago.",
  },
  {
    id: "transferencia",
    label: "Transferencia bancaria",
    description: "Te enviamos los datos y confirmamos tu pedido al recibir el comprobante.",
  },
];

export const CONTACT_INFO = {
  whatsapp: "+56 9 3312 4470",
  email: "hola@horapunta.cl",
  instagram: "@horapunta.cl",
} as const;
