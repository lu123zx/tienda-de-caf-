import { cn } from "@/lib/utils";
import { formatReadyIn } from "@/lib/format";

export function ReadyInBadge({ minutes, size = "md", className }: { minutes: number; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizeClass = size === "lg" ? "text-display-sm" : size === "md" ? "text-mono-lg" : "text-sm";
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 font-mono text-ink", className)}>
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-copper" />
      <span className={cn("font-semibold", sizeClass)}>{formatReadyIn(minutes)}</span>
    </span>
  );
}
