import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CATEGORIES } from "@/lib/products";

export function CategoryGrid() {
  return (
    <section className="border-b border-ink/10">
      <div className="container-hp flex flex-col gap-8 py-14 md:py-20">
        <SectionHeading eyebrow="Categorías" title="Equipa tu mañana en cuatro partes" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalogo?categoria=${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded border border-ink/10 bg-porcelain transition-colors duration-200 hover:border-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              <div className="aspect-[4/3] w-full border-b border-ink/10 bg-secondary/40">
                <ProductIllustration
                  illustration={cat.illustration}
                  accent="#4A5240"
                  className="h-full w-full transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1 p-4">
                <span className="flex items-center gap-1.5 font-mono text-xs text-ink">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper" />
                  {cat.clockTime}
                </span>
                <span className="flex items-center justify-between gap-2 font-display text-base font-bold text-ink">
                  {cat.shortName}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-smoke transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-olive" />
                </span>
                <p className="text-xs text-smoke">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
