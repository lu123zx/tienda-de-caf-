/** Formatea un monto en pesos chilenos: $59.990 (sin decimales, punto de miles). */
export function formatCLP(amount: number): string {
  return `$${Math.round(amount).toLocaleString("es-CL")}`;
}

/** Formatea una fecha ISO a formato largo en español de Chile: "12 de marzo de 2026". */
export function formatDateEs(iso: string): string {
  return new Date(iso).toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Formatea minutos como "listo en 4 min". */
export function formatReadyIn(minutes: number): string {
  return `listo en ${minutes} min`;
}
