import { ProductGridSkeleton } from "@/components/catalog/ProductGridSkeleton";

export default function LoadingCatalogo() {
  return (
    <div className="container-hp flex flex-col gap-6 py-8 md:py-12">
      <div className="flex flex-col gap-2">
        <div className="h-9 w-64 animate-pulse rounded bg-ink/8" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-ink/8" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <div className="hidden lg:block">
          <div className="h-96 animate-pulse rounded bg-ink/8" />
        </div>
        <ProductGridSkeleton />
      </div>
    </div>
  );
}
