import type { Metadata } from "next";
import { Truck, MapPin, PackageCheck } from "lucide-react";
import { REGIONS } from "@/lib/chile-locations";
import { formatCLP } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD, STORE_PICKUP, RM_DESPACHO_LABEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Despacho",
  description: "Cómo calculamos el costo y plazo de despacho por comuna, el despacho gratis sobre $49.990 y el retiro en tienda.",
};

function regionSummary() {
  return REGIONS.map((region) => {
    const costs = region.comunas.map((c) => c.shippingCost);
    const daysMin = Math.min(...region.comunas.map((c) => c.shippingDaysMin));
    const daysMax = Math.max(...region.comunas.map((c) => c.shippingDaysMax));
    return {
      code: region.code,
      name: region.name,
      costMin: Math.min(...costs),
      costMax: Math.max(...costs),
      daysMin,
      daysMax,
    };
  });
}

export default function DespachoPage() {
  const summary = regionSummary();

  return (
    <div className="container-hp flex flex-col gap-12 py-8 md:py-12">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-display-md font-bold text-ink">Despacho</h1>
        <p className="max-w-2xl text-sm text-smoke">
          Despachamos a todo Chile. El costo y el plazo dependen de tu comuna, y puedes verlos antes de agregar el
          producto al carrito, directamente en cada ficha.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Despacho gratis</p>
            <p className="text-sm text-smoke">En pedidos sobre {formatCLP(FREE_SHIPPING_THRESHOLD)}, a cualquier comuna del país.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Región Metropolitana</p>
            <p className="text-sm text-smoke">{RM_DESPACHO_LABEL}.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded border border-ink/10 p-5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-ink">Retiro en tienda</p>
            <p className="text-sm text-smoke">
              Gratis en {STORE_PICKUP.name.replace("Hora Punta — ", "")}, listo en {STORE_PICKUP.readyForPickupHours}.
            </p>
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-display-sm font-bold text-ink">Costo y plazo por región</h2>
        <div className="overflow-x-auto rounded border border-ink/10">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-secondary/40 text-left">
                <th scope="col" className="px-4 py-3 font-medium text-ink">
                  Región
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-ink">
                  Costo
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-ink">
                  Plazo
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.map((r) => (
                <tr key={r.code} className="border-b border-ink/8 last:border-b-0">
                  <td className="px-4 py-3 text-ink">{r.name}</td>
                  <td className="px-4 py-3 font-mono text-ink">
                    {r.costMin === r.costMax ? formatCLP(r.costMin) : `${formatCLP(r.costMin)} - ${formatCLP(r.costMax)}`}
                    <span className="text-smoke"> o gratis sobre {formatCLP(FREE_SHIPPING_THRESHOLD)}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-ink">
                    {r.daysMin === r.daysMax ? `${r.daysMin} días hábiles` : `${r.daysMin}-${r.daysMax} días hábiles`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-smoke">
          Los plazos se cuentan desde que despachamos el pedido, en días hábiles. Puedes ver el detalle exacto de tu
          comuna en la ficha de cada producto, antes de agregarlo al carrito.
        </p>
      </section>

      <section className="flex flex-col gap-3 rounded border border-ink/10 p-6">
        <h2 className="font-display text-base font-bold text-ink">¿Cómo se calcula?</h2>
        <p className="text-sm text-smoke">
          El costo de despacho depende de la comuna de destino y se suma al subtotal del carrito. Si tu pedido supera
          los {formatCLP(FREE_SHIPPING_THRESHOLD)}, el despacho es gratis sin importar la comuna. Puedes revisar el
          progreso hacia el despacho gratis directamente en el carrito.
        </p>
      </section>
    </div>
  );
}
