import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogoContent } from "@/components/catalog/CatalogoContent";
import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Cafeteras, sandwicheras, vasos térmicos y accesorios Hora Punta. Filtra por categoría, precio, tipo de café y tiempo de preparación.",
};

export default function CatalogoPage() {
  return (
    <Suspense fallback={<div className="container-hp py-12"><ProductGridSkeleton count={9} /></div>}>
      <CatalogoContent />
    </Suspense>
  );
}
