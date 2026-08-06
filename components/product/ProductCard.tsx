import Link from "next/link";
import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { ReadyInBadge } from "@/components/product/ReadyInBadge";
import { PriceTag } from "@/components/shared/PriceTag";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const outOfStock = product.availability === "agotado";

  return (
    <Link
      href={`/productos/${product.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded border border-ink/10 bg-porcelain transition-colors duration-200 hover:border-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
        className
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden border-b border-ink/10 bg-secondary/40">
        <ProductIllustration
          illustration={product.image.illustration}
          accent={product.image.accent}
          className="h-full w-full transition-transform duration-200 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isBestSeller && <Badge variant="olive">Más vendido</Badge>}
          {product.isNew && <Badge variant="copper">Nuevo</Badge>}
          {product.availability === "pocas-unidades" && <Badge variant="destructive">Pocas unidades</Badge>}
          {outOfStock && <Badge variant="muted">Agotado</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <p className="text-sm font-medium text-ink">{product.name}</p>
        <p className="text-xs text-smoke line-clamp-2">{product.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
          {product.readyInMinutes > 0 && <ReadyInBadge minutes={product.readyInMinutes} size="sm" />}
        </div>
      </div>
    </Link>
  );
}
