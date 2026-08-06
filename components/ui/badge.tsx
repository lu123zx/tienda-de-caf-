import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-wide transition-colors duration-200",
  {
    variants: {
      variant: {
        default: "border-ink/20 bg-ink text-porcelain",
        outline: "border-ink/20 bg-transparent text-ink",
        olive: "border-olive/30 bg-olive/10 text-olive",
        copper: "border-copper/40 bg-copper/10 text-ink",
        muted: "border-smoke/25 bg-smoke/10 text-smoke",
        destructive: "border-destructive/30 bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
