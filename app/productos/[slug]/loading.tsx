import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingProducto() {
  return (
    <div className="container-hp flex flex-col gap-16 py-8 md:py-12" role="status" aria-label="Cargando producto">
      <Skeleton className="h-4 w-56" />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <Skeleton className="aspect-square w-full" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
      </div>
      <span className="sr-only">Cargando producto…</span>
    </div>
  );
}
