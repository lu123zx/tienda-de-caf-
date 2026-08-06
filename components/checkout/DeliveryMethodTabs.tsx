"use client";

import { MapPin, Truck } from "lucide-react";
import { STORE_PICKUP, RM_DESPACHO_LABEL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function DeliveryMethodTabs({ value, onChange }: { value: "retiro" | "despacho"; onChange: (v: "retiro" | "despacho") => void }) {
  return (
    <div role="radiogroup" aria-label="Método de entrega" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <button
        type="button"
        role="radio"
        aria-checked={value === "despacho"}
        onClick={() => onChange("despacho")}
        className={cn(
          "flex flex-col items-start gap-1.5 rounded border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
          value === "despacho" ? "border-olive bg-olive/5" : "border-ink/20 hover:border-ink/40"
        )}
      >
        <span className="flex items-center gap-2 text-sm font-medium text-ink">
          <Truck className="h-4 w-4 text-copper" aria-hidden="true" />
          Despacho a domicilio
        </span>
        <span className="text-xs text-smoke">{RM_DESPACHO_LABEL}</span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={value === "retiro"}
        onClick={() => onChange("retiro")}
        className={cn(
          "flex flex-col items-start gap-1.5 rounded border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper",
          value === "retiro" ? "border-olive bg-olive/5" : "border-ink/20 hover:border-ink/40"
        )}
      >
        <span className="flex items-center gap-2 text-sm font-medium text-ink">
          <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
          Retiro en tienda
        </span>
        <span className="text-xs text-smoke">Gratis, listo en {STORE_PICKUP.readyForPickupHours}</span>
      </button>
    </div>
  );
}
