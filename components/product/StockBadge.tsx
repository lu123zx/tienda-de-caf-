import { Check, AlertTriangle, X } from "lucide-react";
import type { Availability } from "@/lib/products";

const CONFIG: Record<Availability, { label: string; icon: typeof Check; className: string }> = {
  "en-stock": { label: "En stock, listo para despachar", icon: Check, className: "text-olive" },
  "pocas-unidades": { label: "Pocas unidades disponibles", icon: AlertTriangle, className: "text-copper" },
  agotado: { label: "Agotado por ahora", icon: X, className: "text-destructive" },
};

export function StockBadge({ availability, stockUnits }: { availability: Availability; stockUnits: number }) {
  const config = CONFIG[availability];
  const Icon = config.icon;

  return (
    <p className="flex items-center gap-2 text-sm">
      <Icon className={`h-4 w-4 shrink-0 ${config.className}`} aria-hidden="true" />
      <span className="text-ink">
        {config.label}
        {availability !== "agotado" && (
          <span className="text-smoke"> · {stockUnits} {stockUnits === 1 ? "unidad" : "unidades"}</span>
        )}
      </span>
    </p>
  );
}
