import type { Metadata } from "next";
import { bricolage, interTight, jetbrainsMono } from "./fonts";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CartSheet } from "@/components/cart/CartSheet";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: {
    default: "Hora Punta — Café y desayuno listos en menos de 10 minutos",
    template: "%s · Hora Punta",
  },
  description:
    "Cafeteras, sandwicheras, vasos térmicos y accesorios pensados para la mañana en departamentos chicos de Santiago. Café decente y desayuno caliente en menos de 10 minutos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={`${bricolage.variable} ${interTight.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-porcelain font-body text-ink antialiased">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-porcelain"
        >
          Saltar al contenido principal
        </a>
        <SiteHeader />
        <main id="contenido-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CartSheet />
        <Toaster />
      </body>
    </html>
  );
}
