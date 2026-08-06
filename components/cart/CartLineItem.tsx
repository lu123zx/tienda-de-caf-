"use client";

import { Minus, Plus, X } from "lucide-react";
import Link from "next/link";
import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { formatCLP } from "@/lib/format";
import { useCartStore, type CartLine } from "@/store/cart-store";
import type { IllustrationKey } from "@/lib/products";

export function CartLineItem({ line }: { line: CartLine }) {
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <li className="flex gap-3 border-b border-ink/10 py-4 last:border-b-0">
      <Link
        href={`/productos/${line.productSlug}`}
        className="h-16 w-16 shrink-0 overflow-hidden rounded border border-ink/10 bg-porcelain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
      >
        <ProductIllustration illustration={line.illustration as IllustrationKey} accent={line.accent} className="h-full w-full" />
      </Link>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/productos/${line.productSlug}`}
            className="text-sm font-medium text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
          >
            {line.name}
          </Link>
          <button
            type="button"
            onClick={() => removeItem(line.productSlug, line.variantId)}
            className="shrink-0 rounded-sm p-1 text-smoke transition-colors duration-200 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            aria-label={`Quitar ${line.name} del carrito`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-smoke">{line.variantLabel}</p>
        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-1 rounded border border-ink/15">
            <button
              type="button"
              onClick={() => updateQty(line.productSlug, line.variantId, line.qty - 1)}
              className="flex h-7 w-7 items-center justify-center text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper disabled:opacity-40"
              aria-label={`Reducir cantidad de ${line.name}`}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-6 text-center font-mono text-sm" aria-label={`Cantidad: ${line.qty}`}>
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => updateQty(line.productSlug, line.variantId, line.qty + 1)}
              className="flex h-7 w-7 items-center justify-center text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              aria-label={`Aumentar cantidad de ${line.name}`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="font-mono text-sm font-semibold text-ink">{formatCLP(line.lineTotal)}</span>
        </div>
      </div>
    </li>
  );
}
