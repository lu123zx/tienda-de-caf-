import { PriceTag } from "@/components/shared/PriceTag";
import { formatCLP } from "@/lib/format";
import type { Installments } from "@/lib/products";

export function PriceBlock({
  price,
  compareAtPrice,
  installments,
}: {
  price: number;
  compareAtPrice?: number;
  installments: Installments | null;
}) {
  const hasDiscount = compareAtPrice != null && compareAtPrice > price;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-3">
        <PriceTag price={price} compareAtPrice={compareAtPrice} size="lg" />
        {hasDiscount && (
          <span className="rounded-sm bg-olive/10 px-2 py-0.5 font-mono text-xs font-medium text-olive">
            -{Math.round((1 - price / compareAtPrice) * 100)}%
          </span>
        )}
      </div>
      {installments && (
        <p className="font-mono text-sm text-smoke">
          o {installments.count} de {formatCLP(installments.amount)} sin interés
        </p>
      )}
    </div>
  );
}
