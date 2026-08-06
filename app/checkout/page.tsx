import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Termina tu compra en un solo paso: sin crear cuenta, con RUT, despacho o retiro y medios de pago chilenos.",
};

export default function CheckoutPage() {
  return (
    <div className="container-hp flex flex-col gap-8 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-display-md font-bold text-ink">Finaliza tu compra</h1>
        <p className="text-sm text-smoke">Un solo paso, sin crear cuenta.</p>
      </div>
      <CheckoutForm />
    </div>
  );
}
