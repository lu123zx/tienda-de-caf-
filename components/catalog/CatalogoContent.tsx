"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FiltersSidebar } from "@/components/catalog/FiltersSidebar";
import { SortSelect } from "@/components/catalog/SortSelect";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";
import { EmptyState } from "@/components/catalog/EmptyState";
import { useCatalogFilters } from "@/hooks/use-catalog-filters";
import { PRODUCTS, filterProducts, sortProducts, getCategoryBySlug } from "@/lib/products";

export function CatalogoContent() {
  const state = useCatalogFilters();
  const { filters, sort, setSort, resetFiltros } = state;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filtered = filterProducts(PRODUCTS, filters);
  const sorted = sortProducts(filtered, sort);
  const category = filters.categoria ? getCategoryBySlug(filters.categoria) : undefined;

  const paramsKey = JSON.stringify({ filters, sort });
  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  return (
    <div className="container-hp flex flex-col gap-6 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-display-md font-bold text-ink">
          {category ? category.name : "Catálogo completo"}
        </h1>
        <p className="max-w-2xl text-sm text-smoke">
          {category ? category.description : "Todo el equipamiento Hora Punta para la mañana, en un solo lugar."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-ink/10 py-3">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtros
          </Button>
          <p className="font-mono text-xs text-smoke">
            {sorted.length} {sorted.length === 1 ? "producto" : "productos"}
          </p>
        </div>
        <SortSelect value={sort} onChange={setSort} />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <FiltersSidebar state={state} />
        </aside>

        <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
          <SheetContent side="left" className="w-full max-w-xs overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filtros</SheetTitle>
            </SheetHeader>
            <FiltersSidebar state={state} />
            <SheetClose asChild>
              <Button variant="primary" className="mt-4 w-full">
                Ver {sorted.length} {sorted.length === 1 ? "producto" : "productos"}
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>

        <div>
          {loading ? (
            <ProductGridSkeleton />
          ) : sorted.length === 0 ? (
            <EmptyState onReset={resetFiltros} />
          ) : (
            <ProductGrid products={sorted} />
          )}
        </div>
      </div>
    </div>
  );
}
