import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT_INFO, STORE_PICKUP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp, correo o visita nuestra tienda en Providencia.",
};

export default function ContactoPage() {
  return (
    <div className="container-hp grid grid-cols-1 gap-12 py-8 md:py-12 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-display-md font-bold text-ink">Contacto</h1>
          <p className="max-w-2xl text-sm text-smoke">
            ¿Dudas antes de comprar, un problema con tu pedido o algo de garantía? Escríbenos y te respondemos dentro
            de 1 día hábil.
          </p>
        </div>
        <ContactForm />
      </div>

      <aside className="flex flex-col gap-5">
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">WhatsApp</p>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-smoke underline decoration-ink/20 underline-offset-2 transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
            >
              {CONTACT_INFO.whatsapp}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Correo</p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-sm text-smoke underline decoration-ink/20 underline-offset-2 transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Tienda Providencia</p>
            <p className="text-sm text-smoke">{STORE_PICKUP.address}</p>
            <p className="text-sm text-smoke">{STORE_PICKUP.hours}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
