"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductBySlug } from "@/lib/products";

export interface CartItem {
  productSlug: string;
  variantId: string;
  qty: number;
  unitPrice: number;
  addedAt: number;
}

export interface CartLine extends CartItem {
  name: string;
  variantLabel: string;
  swatch?: string;
  illustration: string;
  accent: string;
  lineTotal: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (productSlug: string, variantId: string, unitPrice: number, qty?: number) => void;
  removeItem: (productSlug: string, variantId: string) => void;
  updateQty: (productSlug: string, variantId: string, qty: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (productSlug, variantId, unitPrice, qty = 1) => {
        const items = [...get().items];
        const existing = items.find((i) => i.productSlug === productSlug && i.variantId === variantId);
        if (existing) {
          existing.qty += qty;
        } else {
          items.push({ productSlug, variantId, qty, unitPrice, addedAt: Date.now() });
        }
        set({ items, isOpen: true });
      },
      removeItem: (productSlug, variantId) => {
        set({ items: get().items.filter((i) => !(i.productSlug === productSlug && i.variantId === variantId)) });
      },
      updateQty: (productSlug, variantId, qty) => {
        if (qty <= 0) {
          get().removeItem(productSlug, variantId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productSlug === productSlug && i.variantId === variantId ? { ...i, qty } : i
          ),
        });
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "hora-punta-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

/** Deriva las líneas de carrito con datos completos de producto para renderizar. */
export function getCartLines(items: CartItem[]): CartLine[] {
  return items
    .map((item) => {
      const product = getProductBySlug(item.productSlug);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === item.variantId);
      const line: CartLine = {
        ...item,
        name: product.name,
        variantLabel: variant?.label ?? "Único",
        swatch: variant?.swatch,
        illustration: product.image.illustration,
        accent: product.image.accent,
        lineTotal: item.unitPrice * item.qty,
      };
      return line;
    })
    .filter((l): l is CartLine => Boolean(l));
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}
