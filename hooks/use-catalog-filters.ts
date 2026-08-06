"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Availability, CatalogFilters, CoffeeType, SortOption } from "@/lib/products";

const COFFEE_TYPES: CoffeeType[] = ["molido", "grano", "capsula", "no-aplica"];
const AVAILABILITIES: Availability[] = ["en-stock", "pocas-unidades", "agotado"];

export interface CatalogUrlState {
  filters: CatalogFilters;
  sort: SortOption;
  setCategoria: (categoria?: string) => void;
  setPrecioRango: (min?: number, max?: number) => void;
  toggleTipoCafe: (tipo: CoffeeType) => void;
  toggleDisponibilidad: (disp: Availability) => void;
  setTiempoMaximo: (minutos?: number) => void;
  setSort: (sort: SortOption) => void;
  resetFiltros: () => void;
}

/** Sincroniza filtros y orden del catálogo con los search params de la URL. */
export function useCatalogFilters(): CatalogUrlState {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters: CatalogFilters = useMemo(() => {
    const categoria = searchParams.get("categoria") as CatalogFilters["categoria"] | null;
    const precioMin = searchParams.get("precioMin");
    const precioMax = searchParams.get("precioMax");
    const tipoCafe = searchParams.getAll("tipoCafe").filter((t): t is CoffeeType => COFFEE_TYPES.includes(t as CoffeeType));
    const disponibilidad = searchParams
      .getAll("disponibilidad")
      .filter((d): d is Availability => AVAILABILITIES.includes(d as Availability));
    const tiempoMaximo = searchParams.get("tiempoMaximo");

    return {
      categoria: categoria ?? undefined,
      precioMin: precioMin ? Number(precioMin) : undefined,
      precioMax: precioMax ? Number(precioMax) : undefined,
      tipoCafe: tipoCafe.length ? tipoCafe : undefined,
      disponibilidad: disponibilidad.length ? disponibilidad : undefined,
      tiempoMaximo: tiempoMaximo ? Number(tiempoMaximo) : undefined,
    };
  }, [searchParams]);

  const sort = (searchParams.get("orden") as SortOption | null) ?? "relevancia";

  const updateParams = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString());
      mutate(params);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const setCategoria = useCallback(
    (categoria?: string) => {
      updateParams((params) => {
        if (categoria) params.set("categoria", categoria);
        else params.delete("categoria");
      });
    },
    [updateParams]
  );

  const setPrecioRango = useCallback(
    (min?: number, max?: number) => {
      updateParams((params) => {
        if (min != null) params.set("precioMin", String(min));
        else params.delete("precioMin");
        if (max != null) params.set("precioMax", String(max));
        else params.delete("precioMax");
      });
    },
    [updateParams]
  );

  const toggleTipoCafe = useCallback(
    (tipo: CoffeeType) => {
      updateParams((params) => {
        const current = params.getAll("tipoCafe");
        params.delete("tipoCafe");
        const next = current.includes(tipo) ? current.filter((t) => t !== tipo) : [...current, tipo];
        next.forEach((t) => params.append("tipoCafe", t));
      });
    },
    [updateParams]
  );

  const toggleDisponibilidad = useCallback(
    (disp: Availability) => {
      updateParams((params) => {
        const current = params.getAll("disponibilidad");
        params.delete("disponibilidad");
        const next = current.includes(disp) ? current.filter((d) => d !== disp) : [...current, disp];
        next.forEach((d) => params.append("disponibilidad", d));
      });
    },
    [updateParams]
  );

  const setTiempoMaximo = useCallback(
    (minutos?: number) => {
      updateParams((params) => {
        if (minutos != null) params.set("tiempoMaximo", String(minutos));
        else params.delete("tiempoMaximo");
      });
    },
    [updateParams]
  );

  const setSort = useCallback(
    (nextSort: SortOption) => {
      updateParams((params) => {
        if (nextSort === "relevancia") params.delete("orden");
        else params.set("orden", nextSort);
      });
    },
    [updateParams]
  );

  const resetFiltros = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  return { filters, sort, setCategoria, setPrecioRango, toggleTipoCafe, toggleDisponibilidad, setTiempoMaximo, setSort, resetFiltros };
}
