import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { WARRANTY_MONTHS, RM_DESPACHO_LABEL } from "@/lib/constants";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: `${WARRANTY_MONTHS} meses de garantía`,
    description: "Cobertura por defectos de fábrica en toda la tienda.",
  },
  {
    icon: Truck,
    title: "Despacho en 24-48 h en RM",
    description: RM_DESPACHO_LABEL.replace("24-48 horas hábiles en la ", ""),
  },
  {
    icon: RotateCcw,
    title: "Cambio gratis si llega fallado",
    description: "Retiramos el producto y coordinamos el cambio sin costo.",
  },
];

export function TrustBar() {
  return (
    <section aria-label="Confianza Hora Punta" className="border-y border-ink/10 bg-secondary/40">
      <div className="container-hp grid grid-cols-1 gap-6 py-8 sm:grid-cols-3 sm:gap-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs text-smoke">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
