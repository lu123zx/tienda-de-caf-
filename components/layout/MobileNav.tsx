"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/lib/products";

const LINKS = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/despacho", label: "Despacho" },
  { href: "/cambios-y-garantia", label: "Cambios y garantía" },
  { href: "/contacto", label: "Contacto" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label="Abrir menú de navegación"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>
      <SheetContent side="left" className="w-full max-w-xs">
        <SheetHeader>
          <SheetTitle>Menú</SheetTitle>
        </SheetHeader>
        <nav aria-label="Navegación principal">
          <ul className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <SheetClose asChild>
                  <Link
                    href={`/catalogo?categoria=${cat.slug}`}
                    className="block rounded-sm px-2 py-2.5 text-sm text-ink transition-colors duration-200 hover:bg-ink/5 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    {cat.shortName}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
          <div className="my-3 h-px bg-ink/10" />
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    className="block rounded-sm px-2 py-2.5 text-sm text-ink transition-colors duration-200 hover:bg-ink/5 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
