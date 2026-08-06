"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-hp flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-mono text-sm text-destructive">Error inesperado</p>
      <h1 className="font-display text-display-md font-bold text-ink">Algo no salió bien</h1>
      <p className="max-w-md text-sm text-smoke">
        Tuvimos un problema al cargar esta página. Puedes intentarlo de nuevo o volver más tarde.
      </p>
      <Button type="button" variant="primary" onClick={reset}>
        Intentar de nuevo
      </Button>
    </div>
  );
}
