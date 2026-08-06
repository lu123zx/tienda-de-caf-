"use client";

import { useState } from "react";
import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { cn } from "@/lib/utils";
import type { IllustrationKey } from "@/lib/products";

const VIEWS: { label: string; className: string }[] = [
  { label: "Vista frontal", className: "" },
  { label: "Detalle", className: "scale-[1.55]" },
  { label: "Vista lateral", className: "-scale-x-100" },
];

export function ProductGallery({
  illustration,
  accent,
  productName,
}: {
  illustration: IllustrationKey;
  accent: string;
  productName: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square w-full overflow-hidden rounded border border-ink/10 bg-secondary/40">
        <ProductIllustration
          illustration={illustration}
          accent={accent}
          className={cn("h-full w-full transition-transform duration-200", VIEWS[active].className)}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {VIEWS.map((view, i) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${view.label} de ${productName}`}
            aria-pressed={active === i}
            className={cn(
              "aspect-square overflow-hidden rounded border bg-secondary/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
              active === i ? "border-olive" : "border-ink/10 hover:border-ink/25"
            )}
          >
            <ProductIllustration illustration={illustration} accent={accent} className={cn("h-full w-full", view.className)} />
          </button>
        ))}
      </div>
    </div>
  );
}
