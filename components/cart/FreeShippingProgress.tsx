import { formatCLP } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FreeShippingProgress({ subtotal, className }: { subtotal: number; className?: string }) {
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const pct = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const achieved = remaining === 0;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-xs text-smoke">
        {achieved ? (
          <span className="font-medium text-olive">Tienes despacho gratis en este pedido.</span>
        ) : (
          <>
            Te faltan <span className="font-mono font-medium text-ink">{formatCLP(remaining)}</span> para despacho
            gratis.
          </>
        )}
      </p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso hacia despacho gratis">
        <div
          className={cn("h-full rounded-full transition-[width] duration-200", achieved ? "bg-olive" : "bg-copper")}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
