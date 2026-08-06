# Hora Punta

Tienda online de "Hora Punta" — equipamiento chileno para la mañana: cafeteras (goteo, cápsula, italiana, espresso
compacta), sandwicheras y calienta-desayunos, vasos térmicos y termos, y accesorios. Pensada para quien vive en un
departamento chico en Santiago, trabaja híbrido y quiere café decente y desayuno caliente en menos de 10 minutos.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** con tokens de marca propios (paleta porcelana/tinta/oliva/cobre, tipografías Bricolage Grotesque,
  Inter Tight y JetBrains Mono)
- Componentes **shadcn/ui** (Radix UI primitives) implementados a mano en `components/ui/`
- **Zustand** para el carrito y la comuna seleccionada (persistidos en `localStorage`)
- **react-hook-form + zod** para checkout y contacto, incluida validación de RUT chileno
- Ilustraciones **SVG inline** hechas a medida — sin fotografías externas

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción + chequeo de tipos y lint
npm run lint     # solo lint
```

## Estructura

- `app/` — rutas (Home, catálogo, ficha de producto, checkout, despacho, cambios y garantía, contacto)
- `components/` — UI por dominio (`home`, `product`, `catalog`, `cart`, `checkout`, `layout`, `ui`, `svg`, `shared`)
- `lib/products.ts` — modelo de datos tipado y catálogo mock (categorías, productos, bundle, testimonios); listo para
  reemplazar por Supabase o la Shopify Storefront API
- `lib/chile-locations.ts` — regiones y comunas de Chile con costo y plazo de despacho
- `lib/rut.ts` — validación y formato de RUT chileno (dígito verificador, módulo 11)
- `store/` — estado global (carrito, comuna seleccionada)
- `schemas/` — esquemas zod de checkout y contacto
