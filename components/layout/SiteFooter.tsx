import Link from "next/link";
import { CATEGORIES } from "@/lib/products";
import { CONTACT_INFO, STORE_PICKUP } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-porcelain">
      <div className="container-hp grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-display text-lg font-bold text-ink">Hora Punta</span>
          <p className="text-sm text-smoke">
            Equipamiento para la mañana en Chile. Café decente y desayuno caliente en menos de 10 minutos.
          </p>
          <p className="font-mono text-xs text-smoke">{STORE_PICKUP.address}</p>
        </div>

        <nav aria-label="Categorías">
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-smoke">Categorías</p>
          <ul className="flex flex-col gap-2">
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

        <nav aria-label="Ayuda">
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-smoke">Ayuda</p>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href="/despacho" className="text-sm text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm">
                Despacho
              </Link>
            </li>
            <li>
              <Link href="/cambios-y-garantia" className="text-sm text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm">
                Cambios y garantía
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="text-sm text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm">
                Contacto
              </Link>
            </li>
            <li>
              <Link href="/catalogo" className="text-sm text-ink transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm">
                Catálogo completo
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-smoke">Contacto</p>
          <ul className="flex flex-col gap-2 text-sm text-ink">
            <li>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
              >
                WhatsApp {CONTACT_INFO.whatsapp}
              </a>
            </li>
            <li className="text-smoke">{STORE_PICKUP.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="container-hp flex flex-col items-center justify-between gap-2 py-5 text-xs text-smoke sm:flex-row">
          <p>© {new Date().getFullYear()} Hora Punta. Todos los derechos reservados.</p>
          <p className="font-mono">Hecho en Santiago, Chile</p>
        </div>
      </div>
    </footer>
  );
}
