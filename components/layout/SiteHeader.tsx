"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { MobileNav } from "@/components/layout/MobileNav";
import { CATEGORIES } from "@/lib/products";
import { cartCount, useCartStore } from "@/store/cart-store";

const NAV_LINKS = [
  { href: "/despacho", label: "Despacho" },
  { href: "/cambios-y-garantia", label: "Cambios y garantía" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const count = cartCount(items);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-porcelain/95 backdrop-blur">
      <div className="container-hp flex h-16 items-center justify-between gap-4 md:h-20">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
          >
            Hora Punta
          </Link>
        </div>

        <nav aria-label="Categorías" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/catalogo?categoria=${cat.slug}`}
                  className="text-sm text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
                >
                  {cat.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <nav aria-label="Enlaces de ayuda" className="hidden md:block">
            <ul className="flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-smoke transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-sm text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            aria-label={`Abrir carrito${count > 0 ? `, ${count} productos` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-copper px-1 font-mono text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
