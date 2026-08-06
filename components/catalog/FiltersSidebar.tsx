"use client";

import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { formatCLP } from "@/lib/format";
import { CATEGORIES, type Availability, type CategorySlug, type CoffeeType } from "@/lib/products";
import type { CatalogUrlState } from "@/hooks/use-catalog-filters";
import { useState, useEffect } from "react";

const PRICE_MIN = 0;
const PRICE_MAX = 100000;

const COFFEE_TYPE_OPTIONS: { value: CoffeeType; label: string }[] = [
  { value: "molido", label: "Molido" },
  { value: "grano", label: "Grano" },
  { value: "capsula", label: "Cápsula" },
];

const AVAILABILITY_OPTIONS: { value: Availability; label: string }[] = [
  { value: "en-stock", label: "En stock" },
  { value: "pocas-unidades", label: "Pocas unidades" },
  { value: "agotado", label: "Agotado" },
];

const TIEMPO_OPTIONS = [
  { value: 3, label: "Hasta 3 min" },
  { value: 5, label: "Hasta 5 min" },
  { value: 10, label: "Hasta 10 min" },
];

export function FiltersSidebar({ state }: { state: CatalogUrlState }) {
  const { filters, setCategoria, setPrecioRango, toggleTipoCafe, toggleDisponibilidad, setTiempoMaximo, resetFiltros } = state;

  const [range, setRange] = useState<[number, number]>([filters.precioMin ?? PRICE_MIN, filters.precioMax ?? PRICE_MAX]);

  useEffect(() => {
    setRange([filters.precioMin ?? PRICE_MIN, filters.precioMax ?? PRICE_MAX]);
  }, [filters.precioMin, filters.precioMax]);

  const hasActiveFilters =
    filters.categoria != null ||
    filters.precioMin != null ||
    filters.precioMax != null ||
    (filters.tipoCafe?.length ?? 0) > 0 ||
    filters.tiempoMaximo != null ||
    (filters.disponibilidad?.length ?? 0) > 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-ink">Filtros</h2>
        {hasActiveFilters && (
          <Button type="button" variant="ghost" size="sm" onClick={resetFiltros} className="h-auto p-0 text-xs text-smoke hover:text-ink">
            Limpiar todo
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["categoria", "precio", "tipo-cafe", "tiempo", "disponibilidad"]}>
        <AccordionItem value="categoria">
          <AccordionTrigger>Categoría</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-1">
              <li>
                <button
                  type="button"
                  onClick={() => setCategoria(undefined)}
                  className={cn(
                    "w-full rounded-sm px-2 py-1.5 text-left text-sm transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
                    !filters.categoria ? "font-medium text-olive" : "text-ink"
                  )}
                  aria-pressed={!filters.categoria}
                >
                  Todas las categorías
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => setCategoria(cat.slug as CategorySlug)}
                    className={cn(
                      "w-full rounded-sm px-2 py-1.5 text-left text-sm transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
                      filters.categoria === cat.slug ? "font-medium text-olive" : "text-ink"
                    )}
                    aria-pressed={filters.categoria === cat.slug}
                  >
                    {cat.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="precio">
          <AccordionTrigger>Precio</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-4 px-1">
              <Slider
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={1000}
                value={range}
                onValueChange={(v) => setRange([v[0], v[1]])}
                onValueCommit={(v) => setPrecioRango(v[0] > PRICE_MIN ? v[0] : undefined, v[1] < PRICE_MAX ? v[1] : undefined)}
                aria-label="Rango de precio"
              />
              <div className="flex items-center justify-between font-mono text-xs text-smoke">
                <span>{formatCLP(range[0])}</span>
                <span>{formatCLP(range[1])}{range[1] >= PRICE_MAX ? "+" : ""}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="tipo-cafe">
          <AccordionTrigger>Tipo de café</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-2.5">
              {COFFEE_TYPE_OPTIONS.map((opt) => {
                const id = `tipo-cafe-${opt.value}`;
                const checked = filters.tipoCafe?.includes(opt.value) ?? false;
                return (
                  <li key={opt.value} className="flex items-center gap-2.5">
                    <Checkbox id={id} checked={checked} onCheckedChange={() => toggleTipoCafe(opt.value)} />
                    <Label htmlFor={id} className="text-sm font-normal">
                      {opt.label}
                    </Label>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="tiempo">
          <AccordionTrigger>Tiempo de preparación</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-1">
              <li>
                <button
                  type="button"
                  onClick={() => setTiempoMaximo(undefined)}
                  className={cn(
                    "w-full rounded-sm px-2 py-1.5 text-left text-sm transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
                    filters.tiempoMaximo == null ? "font-medium text-olive" : "text-ink"
                  )}
                  aria-pressed={filters.tiempoMaximo == null}
                >
                  Cualquiera
                </button>
              </li>
              {TIEMPO_OPTIONS.map((opt) => (
                <li key={opt.value}>
                  <button
                    type="button"
                    onClick={() => setTiempoMaximo(opt.value)}
                    className={cn(
                      "w-full rounded-sm px-2 py-1.5 text-left text-sm transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
                      filters.tiempoMaximo === opt.value ? "font-medium text-olive" : "text-ink"
                    )}
                    aria-pressed={filters.tiempoMaximo === opt.value}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="disponibilidad">
          <AccordionTrigger>Disponibilidad</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-2.5">
              {AVAILABILITY_OPTIONS.map((opt) => {
                const id = `disponibilidad-${opt.value}`;
                const checked = filters.disponibilidad?.includes(opt.value) ?? false;
                return (
                  <li key={opt.value} className="flex items-center gap-2.5">
                    <Checkbox id={id} checked={checked} onCheckedChange={() => toggleDisponibilidad(opt.value)} />
                    <Label htmlFor={id} className="text-sm font-normal">
                      {opt.label}
                    </Label>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Link
        href="/despacho"
        className="mt-2 text-xs text-smoke underline decoration-ink/20 underline-offset-2 transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
      >
        ¿Cómo calculamos el despacho?
      </Link>
    </div>
  );
}
