import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, RotateCcw, PackageX } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { WARRANTY_MONTHS, CONTACT_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cambios y garantía",
  description: `${WARRANTY_MONTHS} meses de garantía por defectos de fábrica y cambio gratis si tu producto llega fallado.`,
};

const STEPS = [
  {
    icon: PackageX,
    title: "1. Cuéntanos qué pasó",
    description: "Escríbenos por WhatsApp o correo con tu número de pedido y una foto o video del problema.",
  },
  {
    icon: RotateCcw,
    title: "2. Coordinamos el retiro",
    description: "Retiramos el producto fallado en tu domicilio o comuna de despacho, sin costo para ti.",
  },
  {
    icon: ShieldCheck,
    title: "3. Recibes el cambio",
    description: "Te enviamos un producto nuevo o reparado apenas confirmamos la falla, dentro del plazo de garantía.",
  },
];

const FAQS = [
  {
    question: "¿Qué cubre la garantía de 12 meses?",
    answer:
      "Cubre defectos de fabricación: piezas que no funcionan como deberían, resistencias que no calientan, motores que no encienden. No cubre golpes, mal uso, ni desgaste normal por uso diario.",
  },
  {
    question: "¿Qué pasa si mi producto llega fallado?",
    answer:
      "Si llega con un defecto de fábrica, coordinamos el cambio gratis dentro de los primeros 30 días desde que lo recibes, sin costo de despacho ni de retiro.",
  },
  {
    question: "¿Puedo cambiar un producto si simplemente no me gustó?",
    answer:
      "Sí, tienes 10 días desde la recepción para arrepentirte de la compra, siempre que el producto esté sin uso y en su empaque original. El costo de despacho de la devolución corre por tu cuenta.",
  },
  {
    question: "¿Cuánto se demora el proceso de cambio?",
    answer:
      "Una vez que retiramos el producto fallado, el cambio queda confirmado en un plazo de 3 a 5 días hábiles, dependiendo de tu comuna.",
  },
];

export default function CambiosYGarantiaPage() {
  return (
    <div className="container-hp flex flex-col gap-12 py-8 md:py-12">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-display-md font-bold text-ink">Cambios y garantía</h1>
        <p className="max-w-2xl text-sm text-smoke">
          Todos los productos Hora Punta tienen {WARRANTY_MONTHS} meses de garantía por defectos de fábrica. Si tu
          pedido llega fallado, el cambio es gratis.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STEPS.map((step) => (
          <div key={step.title} className="flex flex-col gap-2 rounded border border-ink/10 p-5">
            <step.icon className="h-4 w-4 text-copper" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">{step.title}</p>
            <p className="text-sm text-smoke">{step.description}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-display-sm font-bold text-ink">Preguntas frecuentes</h2>
        <Accordion type="single" collapsible>
          {FAQS.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="flex flex-col items-start gap-3 rounded border border-ink/10 bg-secondary/40 p-6">
        <p className="text-sm text-ink">¿Necesitas iniciar un cambio o tienes dudas sobre tu garantía?</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="primary" size="sm">
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/contacto">Ir a contacto</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
