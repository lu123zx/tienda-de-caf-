/** Utilidades de RUT chileno: limpieza, cálculo de dígito verificador, validación y formato. */

export function cleanRut(raw: string): string {
  return raw.replace(/[.\s]/g, "").replace(/-/g, "").toUpperCase();
}

export function computeDv(body: string): string {
  let sum = 0;
  let mult = 2;
  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body[i], 10) * mult;
    mult = mult === 7 ? 2 : mult + 1;
  }
  const rest = 11 - (sum % 11);
  if (rest === 11) return "0";
  if (rest === 10) return "K";
  return String(rest);
}

export function isValidRut(raw: string): boolean {
  const clean = cleanRut(raw);
  if (!/^\d{7,8}[0-9K]$/.test(clean)) return false;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);
  return computeDv(body) === dv;
}

/** Formatea a "12.345.678-9" a partir de cualquier entrada con o sin puntos/guion. */
export function formatRut(raw: string): string {
  const clean = cleanRut(raw);
  if (clean.length < 2) return clean;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);
  const withThousands = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${withThousands}-${dv}`;
}
