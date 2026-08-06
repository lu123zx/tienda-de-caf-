import { findComuna } from "./chile-locations";
import { FREE_SHIPPING_THRESHOLD } from "./constants";

export interface ShippingQuote {
  found: true;
  cost: number;
  isFree: boolean;
  daysMin: number;
  daysMax: number;
  comuna: string;
}

export interface ShippingQuoteNotFound {
  found: false;
}

/** Calcula el costo y plazo de despacho para una comuna y un subtotal de carrito. */
export function calcDespacho(
  regionCode: string,
  comunaName: string,
  subtotal: number
): ShippingQuote | ShippingQuoteNotFound {
  const comuna = findComuna(regionCode, comunaName);
  if (!comuna) return { found: false };

  const isFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  return {
    found: true,
    cost: isFree ? 0 : comuna.shippingCost,
    isFree,
    daysMin: comuna.shippingDaysMin,
    daysMax: comuna.shippingDaysMax,
    comuna: comuna.name,
  };
}
