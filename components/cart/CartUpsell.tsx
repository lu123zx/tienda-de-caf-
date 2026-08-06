"use client";

import { Plus } from "lucide-react";
import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { formatCLP } from "@/lib/format";
import { PRODUCTS, getProductBySlug, type Product } from "@/lib/products";
import { useCartStore } from "@/store/cart-store";

function getUpsellCandidates(cartItems: { productSlug: string }[]): Product[] {
  const inCartSlugs = new Set(cartItems.map((i) => i.productSlug));
  const accessorySlugs = new Set<string>();

  cartItems.forEach((item) => {
    const product = getProductBySlug(item.productSlug);
    product?.compatibleAccessorySlugs?.forEach((slug) => accessorySlugs.add(slug));
  });

  let candidates = Array.from(accessorySlugs)
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => p != null && !inCartSlugs.has(p.slug));

  if (candidates.length < 2) {
    const fallback = PRODUCTS.filter((p) => p.categorySlug === "accesorios" && !inCartSlugs.has(p.slug));
    candidates = [...candidates, ...fallback].filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i);
  }

  return candidates.slice(0, 3);
}

export function CartUpsell() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);

  if (items.length === 0) return null;
  const candidates = getUpsellCandidates(items);
  if (candidates.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 border-t border-ink/10 pt-4">
      <p className="font-mono text-xs uppercase tracking-wide text-smoke">Complementa tu pedido</p>
      <ul className="flex flex-col gap-2.5">
        {candidates.map((product) => {
          const variant = product.variants[0];
          return (
            <li key={product.slug} className="flex items-center gap-3 rounded border border-ink/10 p-2.5">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded border border-ink/10">
                <ProductIllustration illustration={product.image.illustration} accent={product.image.accent} className="h-full w-full" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-ink">{product.name}</p>
                <p className="font-mono text-xs text-smoke">{formatCLP(product.price + variant.priceDelta)}</p>
              </div>
              <button
                type="button"
                onClick={() => addItem(product.slug, variant.id, product.price + variant.priceDelta)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-ink/20 text-ink transition-colors duration-200 hover:bg-olive hover:text-porcelain hover:border-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                aria-label={`Agregar ${product.name} al carrito`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
