"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { REGIONS } from "@/lib/chile-locations";
import { calcDespacho } from "@/lib/shipping";
import { formatCLP } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD, STORE_PICKUP } from "@/lib/constants";
import { useLocationStore } from "@/store/location-store";

export function ShippingEstimator({ price }: { price: number }) {
  const { regionCode, comunaName, setLocation } = useLocationStore();
  const [localRegion, setLocalRegion] = useState(regionCode ?? "");
  const [localComuna, setLocalComuna] = useState(comunaName ?? "");

  const region = REGIONS.find((r) => r.code === localRegion);
  const quote = localRegion && localComuna ? calcDespacho(localRegion, localComuna, price) : null;

  function handleRegionChange(code: string) {
    setLocalRegion(code);
    setLocalComuna("");
  }

  function handleComunaChange(comuna: string) {
    setLocalComuna(comuna);
    setLocation(localRegion, comuna);
  }

  return (
    <div className="flex flex-col gap-3 rounded border border-ink/10 p-4">
      <p className="flex items-center gap-2 text-sm font-medium text-ink">
        <Truck className="h-4 w-4 text-copper" aria-hidden="true" />
        Calcula el despacho a tu comuna
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="shipping-region">Región</Label>
          <Select value={localRegion} onValueChange={handleRegionChange}>
            <SelectTrigger id="shipping-region">
              <SelectValue placeholder="Selecciona tu región" />
            </SelectTrigger>
            <SelectContent>
              {REGIONS.map((r) => (
                <SelectItem key={r.code} value={r.code}>
                  {r.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="shipping-comuna">Comuna</Label>
          <Select value={localComuna} onValueChange={handleComunaChange} disabled={!region}>
            <SelectTrigger id="shipping-comuna">
              <SelectValue placeholder="Selecciona tu comuna" />
            </SelectTrigger>
            <SelectContent>
              {region?.comunas.map((c) => (
                <SelectItem key={c.name} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {quote?.found && (
        <p className="font-mono text-sm text-ink" role="status">
          {quote.isFree ? (
            <span className="text-olive">Despacho gratis</span>
          ) : (
            <>
              Despacho: {formatCLP(quote.cost)}
              <span className="text-smoke"> · agrega {formatCLP(FREE_SHIPPING_THRESHOLD - price)} más para que sea gratis</span>
            </>
          )}
          {" · "}
          {quote.daysMin === quote.daysMax ? `${quote.daysMin} días hábiles` : `${quote.daysMin}-${quote.daysMax} días hábiles`}
        </p>
      )}

      <p className="text-xs text-smoke">
        También puedes retirar sin costo en {STORE_PICKUP.name.replace("Hora Punta — ", "")}, listo en {STORE_PICKUP.readyForPickupHours}.
      </p>
    </div>
  );
}
