"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCLP } from "@/lib/format";
import type { ProductVariant } from "@/lib/products";

export function VariantSelector({
  variants,
  selectedId,
  onSelect,
}: {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  if (variants.length <= 1) return null;

  const hasSwatches = variants.some((v) => v.swatch);

  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="text-sm font-medium text-ink">Elige una opción</legend>
      <div className="flex flex-wrap gap-2.5">
        {variants.map((variant) => {
          const selected = variant.id === selectedId;
          const disabled = variant.stock === 0;
          const priceLabel =
            variant.priceDelta !== 0
              ? `${variant.priceDelta > 0 ? "+" : ""}${formatCLP(variant.priceDelta)}`
              : null;

          if (hasSwatches && variant.swatch) {
            return (
              <button
                key={variant.id}
                type="button"
                disabled={disabled}
                onClick={() => onSelect(variant.id)}
                aria-pressed={selected}
                title={`${variant.label}${disabled ? " (agotado)" : ""}`}
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-1",
                  selected ? "border-olive ring-1 ring-olive" : "border-ink/20 hover:border-ink/40",
                  disabled && "cursor-not-allowed opacity-40"
                )}
              >
                <span
                  className="h-7 w-7 rounded-full border border-ink/10"
                  style={{ backgroundColor: variant.swatch }}
                  aria-hidden="true"
                />
                {selected && <Check className="absolute h-3.5 w-3.5 text-porcelain mix-blend-difference" aria-hidden="true" />}
                <span className="sr-only">{variant.label}</span>
              </button>
            );
          }

          return (
            <button
              key={variant.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(variant.id)}
              aria-pressed={selected}
              className={cn(
                "rounded border px-3.5 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-1",
                selected ? "border-olive bg-olive/5 font-medium text-olive" : "border-ink/20 text-ink hover:border-ink/40",
                disabled && "cursor-not-allowed opacity-40"
              )}
            >
              {variant.label}
              {priceLabel && <span className="ml-1.5 font-mono text-xs text-smoke">{priceLabel}</span>}
              {disabled && <span className="ml-1.5 text-xs text-smoke">(agotado)</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
