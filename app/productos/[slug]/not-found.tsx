import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProductoNoEncontrado() {
  return (
    <div className="container-hp flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-mono text-sm text-copper">Error 404</p>
      <h1 className="font-display text-display-md font-bold text-ink">No encontramos ese producto</h1>
      <p className="max-w-md text-sm text-smoke">
        Puede que el producto ya no esté disponible o que el enlace tenga un error. Revisa el catálogo completo para
        encontrar lo que buscas.
      </p>
      <Button asChild variant="primary">
        <Link href="/catalogo">Ver catálogo</Link>
      </Button>
    </div>
  );
}
