import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Coffee, Layers } from "lucide-react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { SpecsAccordion } from "@/components/product/SpecsAccordion";
import { ProductFaq } from "@/components/product/ProductFaq";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  PRODUCTS,
  getProductBySlug,
  getCategoryBySlug,
  getRelatedProducts,
  getAccessoriesFor,
} from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline,
  };
}

const COFFEE_TYPE_LABEL: Record<string, string> = {
  molido: "Café molido",
  grano: "Café en grano",
  capsula: "Cápsulas",
  "no-aplica": "No aplica",
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product, 4);
  const accessories = getAccessoriesFor(product);

  return (
    <div className="container-hp flex flex-col gap-16 py-8 md:py-12">
      <nav aria-label="Ruta de navegación" className="flex items-center gap-1.5 text-xs text-smoke">
        <Link href="/" className="transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm">
          Inicio
        </Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <Link
          href={`/catalogo?categoria=${product.categorySlug}`}
          className="transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
        >
          {category?.shortName ?? "Catálogo"}
        </Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery illustration={product.image.illustration} accent={product.image.accent} productName={product.name} />
        <ProductPurchasePanel product={product} />
      </div>

      <section className="grid grid-cols-1 gap-4 rounded border border-ink/10 p-5 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <Coffee className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Café que acepta</p>
            <p className="text-sm text-smoke">{COFFEE_TYPE_LABEL[product.coffeeType]}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Compatibilidad de cápsulas</p>
            <p className="text-sm text-smoke">
              {product.capsuleCompatibility?.length ? product.capsuleCompatibility.join(", ") : "No aplica para este producto"}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-10">
          <SpecsAccordion specs={product.specs} dimensionsCm={product.dimensionsCm} />
          <ProductFaq faqs={product.faqs} />
          <ProductReviews product={product} />
        </div>

        {accessories.length > 0 && (
          <aside className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-wide text-smoke">Accesorios compatibles</p>
            <div className="flex flex-col gap-3">
              {accessories.map((acc) => (
                <ProductCard key={acc.slug} product={acc} />
              ))}
            </div>
          </aside>
        )}
      </div>

      {related.length > 0 && (
        <section className="flex flex-col gap-6">
          <SectionHeading eyebrow={category?.shortName ?? "Relacionados"} title="También te puede servir" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
