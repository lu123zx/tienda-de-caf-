"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PriceBlock } from "@/components/product/PriceBlock";
import { ReadyInBadge } from "@/components/product/ReadyInBadge";
import { StockBadge } from "@/components/product/StockBadge";
import { VariantSelector } from "@/components/product/VariantSelector";
import { ShippingEstimator } from "@/components/product/ShippingEstimator";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { toast } from "@/components/ui/sonner";
import type { Product } from "@/lib/products";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const unitPrice = product.price + variant.priceDelta;
  const outOfStock = variant.stock === 0 || product.availability === "agotado";

  function handleAddToCart() {
    addItem(product.slug, variant.id, unitPrice, qty);
    toast.success(`${product.name} agregado al carrito`, {
      description: `${qty} × ${variant.label} · ${unitPrice.toLocaleString("es-CL")}`,
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-wide text-smoke">{variant.sku}</p>
        <h1 className="font-display text-display-md font-bold text-ink">{product.name}</h1>
        <p className="mt-1 text-sm text-smoke">{product.tagline}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <PriceBlock price={unitPrice} compareAtPrice={product.compareAtPrice} installments={product.installments} />
        {product.readyInMinutes > 0 && <ReadyInBadge minutes={product.readyInMinutes} size="lg" />}
      </div>

      <p className="max-w-xl text-sm leading-relaxed text-ink">{product.description}</p>

      <VariantSelector variants={product.variants} selectedId={variantId} onSelect={setVariantId} />

      <StockBadge availability={product.availability} stockUnits={variant.stock} />

      <ShippingEstimator price={unitPrice * qty} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-1 rounded border border-ink/20 w-fit">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            className="flex h-11 w-11 items-center justify-center text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper disabled:opacity-40"
            aria-label="Reducir cantidad"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center font-mono text-sm" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(variant.stock || 1, q + 1))}
            disabled={qty >= Math.max(variant.stock, 1)}
            className="flex h-11 w-11 items-center justify-center text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper disabled:opacity-40"
            aria-label="Aumentar cantidad"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          type="button"
          variant="primary"
          size="lg"
          className="flex-1"
          disabled={outOfStock}
          onClick={handleAddToCart}
        >
          {outOfStock ? "Producto agotado" : "Agregar al carrito"}
        </Button>
      </div>
    </div>
  );
}
