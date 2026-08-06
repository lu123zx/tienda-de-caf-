"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { CartUpsell } from "@/components/cart/CartUpsell";
import { FreeShippingProgress } from "@/components/cart/FreeShippingProgress";
import { PriceTag } from "@/components/shared/PriceTag";
import { cartSubtotal, getCartLines, useCartStore } from "@/store/cart-store";

export function CartSheet() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const items = useCartStore((s) => s.items);

  const lines = getCartLines(items);
  const subtotal = cartSubtotal(items);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? toggleCart() : closeCart())}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Tu carrito</SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <ShoppingBag className="h-8 w-8 text-smoke" aria-hidden="true" />
            <p className="text-sm text-smoke">Tu carrito está vacío por ahora.</p>
            <Button asChild variant="primary" size="sm">
              <Link href="/catalogo" onClick={closeCart}>
                Ver catálogo
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              <ul>
                {lines.map((line) => (
                  <CartLineItem key={`${line.productSlug}-${line.variantId}`} line={line} />
                ))}
              </ul>
              <CartUpsell />
            </div>

            <SheetFooter>
              <FreeShippingProgress subtotal={subtotal} />
              <div className="flex items-center justify-between border-t border-ink/10 pt-3">
                <span className="text-sm font-medium text-ink">Subtotal</span>
                <PriceTag price={subtotal} size="sm" />
              </div>
              <Button asChild variant="primary" size="lg" className="w-full">
                <Link href="/checkout" onClick={closeCart}>
                  Ir a pagar
                </Link>
              </Button>
              <SheetClose asChild>
                <Button variant="ghost" size="sm" className="w-full">
                  Seguir comprando
                </Button>
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
