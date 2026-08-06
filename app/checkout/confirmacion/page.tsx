import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCLP } from "@/lib/format";
import { STORE_PICKUP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pedido confirmado",
  description: "Tu pedido en Hora Punta fue confirmado.",
};

export default function ConfirmacionPage({
  searchParams,
}: {
  searchParams: { order?: string; total?: string; email?: string; metodo?: string };
}) {
  const order = searchParams.order ?? "HP-000000";
  const total = searchParams.total ? Number(searchParams.total) : null;
  const email = searchParams.email;
  const metodo = searchParams.metodo;

  return (
    <div className="container-hp flex flex-col items-center gap-6 py-16 text-center md:py-24">
      <CheckCircle2 className="h-10 w-10 text-olive" aria-hidden="true" />
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-display-md font-bold text-ink">¡Gracias por tu compra!</h1>
        <p className="text-sm text-smoke">
          Tu pedido <span className="font-mono font-medium text-ink">{order}</span> fue confirmado.
        </p>
      </div>

      <div className="flex flex-col gap-2 rounded border border-ink/10 px-6 py-5">
        {total != null && (
          <p className="text-sm text-ink">
            Total pagado: <span className="font-mono font-semibold">{formatCLP(total)}</span>
          </p>
        )}
        {email && <p className="text-sm text-smoke">Enviamos la confirmación a {email}.</p>}
        <p className="text-sm text-smoke">
          {metodo === "retiro"
            ? `Retira en ${STORE_PICKUP.name.replace("Hora Punta — ", "")}, listo en ${STORE_PICKUP.readyForPickupHours}.`
            : "Te avisaremos por correo cuando tu pedido salga a despacho."}
        </p>
      </div>

      <Button asChild variant="primary">
        <Link href="/catalogo">Seguir comprando</Link>
      </Button>
    </div>
  );
}
