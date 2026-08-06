import { ProductIllustration } from "@/components/svg/illustrations/ProductIllustration";
import { formatCLP } from "@/lib/format";
import type { CartLine } from "@/store/cart-store";
import type { IllustrationKey } from "@/lib/products";

export function OrderSummary({
  lines,
  subtotal,
  shippingCost,
  shippingLabel,
  total,
}: {
  lines: CartLine[];
  subtotal: number;
  shippingCost: number | null;
  shippingLabel: string;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-4 rounded border border-ink/10 p-5">
      <h2 className="font-display text-base font-bold text-ink">Tu pedido</h2>
      <ul className="flex flex-col divide-y divide-ink/8">
        {lines.map((line) => (
          <li key={`${line.productSlug}-${line.variantId}`} className="flex items-center gap-3 py-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-ink/10">
              <ProductIllustration illustration={line.illustration as IllustrationKey} accent={line.accent} className="h-full w-full" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-porcelain">
                {line.qty}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-ink">{line.name}</p>
              <p className="text-xs text-smoke">{line.variantLabel}</p>
            </div>
            <span className="font-mono text-xs text-ink">{formatCLP(line.lineTotal)}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2 border-t border-ink/10 pt-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-smoke">Subtotal</span>
          <span className="font-mono text-ink">{formatCLP(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-smoke">Despacho</span>
          <span className="font-mono text-ink">
            {shippingCost == null ? shippingLabel : shippingCost === 0 ? "Gratis" : formatCLP(shippingCost)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-ink/10 pt-2 text-base font-semibold">
          <span className="text-ink">Total</span>
          <span className="font-mono text-ink">{formatCLP(total)}</span>
        </div>
      </div>
    </div>
  );
}
