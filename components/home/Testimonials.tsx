import { Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TESTIMONIALS } from "@/lib/products";

export function Testimonials() {
  return (
    <section>
      <div className="container-hp flex flex-col gap-8 py-14 md:py-20">
        <SectionHeading eyebrow="Clientes" title="Mañanas que ya cambiaron" align="center" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.id} className="flex flex-col gap-4 rounded border border-ink/10 p-6">
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < t.rating ? "fill-copper text-copper" : "text-ink/15"}`} />
                ))}
              </div>
              <span className="sr-only">{t.rating} de 5 estrellas</span>
              <blockquote className="flex-1 text-sm text-ink">“{t.quote}”</blockquote>
              <figcaption className="text-xs text-smoke">
                <span className="font-medium text-ink">{t.name}</span> · {t.comuna}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
