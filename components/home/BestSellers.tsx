import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { getBestSellers } from "@/lib/products";

export function BestSellers() {
  const products = getBestSellers(6);

  return (
    <section className="border-b border-ink/10">
      <div className="container-hp flex flex-col gap-8 py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Lo más pedido" title="Los 6 productos que más se repiten" />
          <Button asChild variant="outline">
            <Link href="/catalogo?orden=mas-vendidos">Ver todo el catálogo</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
