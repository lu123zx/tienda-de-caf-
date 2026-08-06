import { cn } from "@/lib/utils";
import { formatCLP } from "@/lib/format";

export interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PriceTagProps["size"]>, string> = {
  sm: "text-base",
  md: "text-mono-lg",
  lg: "text-display-sm",
};

export function PriceTag({ price, compareAtPrice, size = "md", className }: PriceTagProps) {
  const hasDiscount = compareAtPrice != null && compareAtPrice > price;
  return (
    <span className={cn("inline-flex items-baseline gap-2 font-mono", className)}>
      <span className={cn("font-semibold text-ink", SIZE_CLASSES[size])}>{formatCLP(price)}</span>
      {hasDiscount && <span className="text-sm text-smoke line-through">{formatCLP(compareAtPrice)}</span>}
    </span>
  );
}
