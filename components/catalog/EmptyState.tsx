import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded border border-dashed border-ink/20 px-6 py-16 text-center">
      <SearchX className="h-8 w-8 text-smoke" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-ink">Ningún producto calza con esos filtros.</p>
        <p className="text-sm text-smoke">Prueba soltando el rango de precio.</p>
      </div>
      <Button type="button" variant="outline" size="sm" onClick={onReset}>
        Quitar todos los filtros
      </Button>
    </div>
  );
}
