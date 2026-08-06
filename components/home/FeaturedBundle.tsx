"use client";

import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { ReadyInBadge } from "@/components/product/ReadyInBadge";
import { PriceTag } from "@/components/shared/PriceTag";
import { Button } from "@/components/ui/button";
import { getProductBySlug, FEATURED_BUNDLE } from "@/lib/products";
import { formatCLP } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { toast } from "@/components/ui/sonner";

export function FeaturedBundle() {
  const addItem = useCartStore((s) => s.addItem);
  const items = FEATURED_BUNDLE.items
    .map((i) => getProductBySlug(i.productSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const ahorro = FEATURED_BUNDLE.compareAtPrice - FEATURED_BUNDLE.price;

  function agregarBundle() {
    items.forEach((product) => {
      const variant = product.variants[0];
      addItem(product.slug, variant.id, product.price + variant.priceDelta);
    });
    toast.success("Bundle Mañana Lista agregado al carrito", {
      description: `${items.length} productos por ${formatCLP(FEATURED_BUNDLE.price)}.`,
    });
  }

  return (
    <section id="bundle-manana-lista" className="scroll-mt-20 border-b border-ink/10 bg-ink text-porcelain">
      <div className="container-hp grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-copper-light">Bundle destacado</span>
          <h2 className="font-display text-display-md font-bold text-porcelain">{FEATURED_BUNDLE.name}</h2>
          <p className="max-w-md text-body text-porcelain/75">{FEATURED_BUNDLE.description}</p>

          <div className="flex flex-wrap items-center gap-4">
            <PriceTag price={FEATURED_BUNDLE.price} compareAtPrice={FEATURED_BUNDLE.compareAtPrice} size="lg" className="text-porcelain [&>span:first-child]:text-porcelain" />
            <ReadyInBadge minutes={FEATURED_BUNDLE.readyInMinutes} size="md" className="text-porcelain [&>span:last-child]:text-porcelain" />
          </div>
          <p className="font-mono text-sm text-copper-light">Ahorras {formatCLP(ahorro)}</p>

          <Button onClick={agregarBundle} variant="copper" size="lg" className="w-fit">
            Agregar bundle al carrito
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {items.map((product) => (
            <div key={product.slug} className="flex flex-col gap-2 rounded border border-porcelain/15 p-3">
              <div className="aspect-square overflow-hidden rounded border border-porcelain/10 bg-porcelain/5">
                <ProductIllustration illustration={product.image.illustration} accent={product.image.accent} className="h-full w-full" />
              </div>
              <p className="text-xs text-porcelain/85">{product.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
