import Link from "next/link";
import { cn } from "@/lib/utils";

export interface MorningClockProps {
  variant?: "hero" | "compact";
  className?: string;
}

const STOPS = [
  { time: "07:00", label: "despiertas", href: null as string | null },
  { time: "07:04", label: "café listo", href: "/catalogo?categoria=cafeteras" },
  { time: "07:08", label: "desayuno caliente", href: "/catalogo?categoria=sandwicheras" },
  { time: "07:15", label: "sales", href: "/catalogo?categoria=vasos-termicos" },
];

/**
 * Elemento firma de Hora Punta: la línea de tiempo de la mañana.
 * Cada marca enlaza a la categoría de producto que la hace posible.
 */
export function MorningClock({ variant = "hero", className }: MorningClockProps) {
  const isHero = variant === "hero";

  return (
    <ol
      className={cn(
        "flex w-full flex-col gap-0 divide-y divide-ink/10 border-y border-ink/10 font-mono sm:flex-row sm:divide-x sm:divide-y-0",
        isHero ? "text-sm md:text-base" : "text-xs",
        className
      )}
      aria-label="Línea de tiempo de la mañana Hora Punta"
    >
      {STOPS.map((stop) => {
        const content = (
          <span className="flex flex-1 items-baseline gap-2.5 py-3.5 sm:flex-col sm:items-start sm:gap-1.5 sm:py-4 md:py-5">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper" />
              {stop.time}
            </span>
            <span className="text-smoke">{stop.label}</span>
          </span>
        );

        return (
          <li key={stop.time} className="flex-1 px-0 sm:px-5 first:sm:pl-0 last:sm:pr-0">
            {stop.href ? (
              <Link
                href={stop.href}
                className="group -mx-1 flex rounded-sm px-1 transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                {content}
              </Link>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ol>
  );
}
