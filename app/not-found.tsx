import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-hp flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-mono text-sm text-copper">Error 404</p>
      <h1 className="font-display text-display-md font-bold text-ink">Esta página no existe</h1>
      <p className="max-w-md text-sm text-smoke">
        Revisa la dirección o vuelve al inicio para seguir viendo el catálogo de Hora Punta.
      </p>
      <Button asChild variant="primary">
        <Link href="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
