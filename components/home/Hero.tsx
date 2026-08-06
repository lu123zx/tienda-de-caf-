import Link from "next/link";
import { MorningClock } from "@/components/home/MorningClock";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function Hero() {
  return (
    <section className="border-b border-ink/10">
      <div className="container-hp flex flex-col gap-10 py-14 md:py-20">
        <ScrollReveal>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-olive">Hora Punta · Santiago, Chile</span>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <h1 className="max-w-3xl text-balance font-display text-display-xl font-bold text-ink">
            Café y desayuno listos antes de que se te haga tarde.
          </h1>
        </ScrollReveal>

        <ScrollReveal delayMs={160}>
          <p className="max-w-xl text-body text-smoke">
            Cafeteras, sandwicheras, vasos térmicos y accesorios pensados para un departamento chico y una salida
            apurada. Sin ceremonias, sin ocupar medio mesón, con desayuno caliente en menos de 10 minutos.
          </p>
        </ScrollReveal>

        <ScrollReveal delayMs={220}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="primary" size="lg">
              <Link href="/catalogo">Ver catálogo</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#bundle-manana-lista">Ver bundle Mañana Lista</Link>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={280}>
          <MorningClock variant="hero" />
        </ScrollReveal>
      </div>
    </section>
  );
}
