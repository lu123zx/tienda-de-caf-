// Capa de datos mock de Hora Punta.
// Tipada de punta a punta y aislada en este archivo para poder reemplazarla
// después por Supabase o la Shopify Storefront API sin tocar los componentes.

export type CategorySlug = "cafeteras" | "sandwicheras" | "vasos-termicos" | "accesorios";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  clockTime: string;
  clockLabel: string;
  illustration: IllustrationKey;
}

export type CoffeeType = "molido" | "grano" | "capsula" | "no-aplica";

export type Availability = "en-stock" | "pocas-unidades" | "agotado";

export type IllustrationKey =
  | "cafetera-goteo"
  | "cafetera-capsula"
  | "cafetera-italiana"
  | "cafetera-espresso"
  | "sandwichera"
  | "calienta-desayuno"
  | "tostador"
  | "vaso-termico"
  | "termo"
  | "filtros"
  | "capsulas-reutilizables"
  | "jarra-medidora"
  | "bundle";

export interface ProductImage {
  illustration: IllustrationKey;
  accent: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  swatch?: string;
  priceDelta: number;
  stock: number;
  sku: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductReview {
  id: string;
  author: string;
  comuna: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Installments {
  count: number;
  amount: number;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  installments: Installments | null;
  readyInMinutes: number;
  coffeeType: CoffeeType;
  capsuleCompatibility?: string[];
  dimensionsCm: { width: number; depth: number; height: number };
  availability: Availability;
  stockUnits: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  createdAt: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  faqs: FaqItem[];
  reviews: ProductReview[];
  image: ProductImage;
  compatibleAccessorySlugs?: string[];
}

export interface BundleItem {
  productSlug: string;
}

export interface Bundle {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  items: BundleItem[];
  price: number;
  compareAtPrice: number;
  readyInMinutes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  comuna: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

// ---------------------------------------------------------------------------
// Categorías
// ---------------------------------------------------------------------------

export const CATEGORIES: Category[] = [
  {
    slug: "cafeteras",
    name: "Cafeteras",
    shortName: "Cafeteras",
    description: "Goteo, cápsula, italiana y espresso compacta. El café listo antes de que termines de vestirte.",
    clockTime: "07:04",
    clockLabel: "café listo",
    illustration: "cafetera-goteo",
  },
  {
    slug: "sandwicheras",
    name: "Sandwicheras y calienta-desayunos",
    shortName: "Desayuno caliente",
    description: "Sandwichera, calienta-desayuno y tostador para un desayuno caliente sin ensuciar la cocina.",
    clockTime: "07:08",
    clockLabel: "desayuno caliente",
    illustration: "sandwichera",
  },
  {
    slug: "vasos-termicos",
    name: "Vasos térmicos y termos",
    shortName: "Para llevar",
    description: "Vasos térmicos y termos que aguantan la micro, el metro y la primera reunión.",
    clockTime: "07:15",
    clockLabel: "sales",
    illustration: "vaso-termico",
  },
  {
    slug: "accesorios",
    name: "Accesorios",
    shortName: "Accesorios",
    description: "Filtros, cápsulas reutilizables y dosificadores para que tu equipo rinda más.",
    clockTime: "07:00",
    clockLabel: "despiertas",
    illustration: "jarra-medidora",
  },
];

// ---------------------------------------------------------------------------
// Productos
// ---------------------------------------------------------------------------

export const PRODUCTS: Product[] = [
  // ---- CAFETERAS -----------------------------------------------------------
  {
    slug: "cafetera-goteo-directo-12",
    name: "Cafetera de Goteo Directo 12",
    categorySlug: "cafeteras",
    tagline: "12 tazas, jarra de vidrio y placa que mantiene la temperatura.",
    description:
      "La cafetera de goteo para cuando hay que servir a toda la casa. Jarra de vidrio de 1,5 L, placa térmica que mantiene el café caliente por 30 minutos y filtro permanente incluido para no depender de comprar filtros de papel cada semana.",
    price: 34990,
    compareAtPrice: 39990,
    installments: { count: 3, amount: 11664 },
    readyInMinutes: 4,
    coffeeType: "molido",
    dimensionsCm: { width: 22, depth: 20, height: 32 },
    availability: "en-stock",
    stockUnits: 34,
    isBestSeller: true,
    createdAt: "2025-03-10",
    variants: [
      { id: "unico", label: "Único", priceDelta: 0, stock: 34, sku: "HP-CGD12-NEG" },
    ],
    specs: [
      { label: "Capacidad", value: "12 tazas (1,5 L)" },
      { label: "Café que acepta", value: "Molido tipo filtro" },
      { label: "Filtro", value: "Permanente incluido, compatible con filtro de papel N°4" },
      { label: "Potencia", value: "900 W" },
      { label: "Apagado automático", value: "Sí, a los 40 minutos" },
      { label: "Material jarra", value: "Vidrio resistente al calor" },
      { label: "Lavado", value: "Jarra y filtro aptos para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Cuánto café molido lleva para 12 tazas?",
        answer:
          "Con 90-100 g de café molido tipo filtro llenas la jarra completa. La cuchara dosificadora viene incluida en la caja.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "La jarra de vidrio y el filtro permanente sí. La base con la resistencia se limpia solo con un paño húmedo.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "22 x 20 cm de base y 32 cm de alto: entra en un mesón de departamento sin tapar los muebles altos.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Javiera Muñoz",
        comuna: "Ñuñoa",
        rating: 5,
        date: "2026-05-14",
        title: "Rinde para toda la semana de visitas",
        body: "La compré para tener respaldo cuando llega gente a la casa. Parte a los pocos segundos de apretar el botón y el café queda caliente hasta que se acaba la jarra.",
        verified: true,
      },
      {
        id: "r2",
        author: "Pablo Sanhueza",
        comuna: "San Miguel",
        rating: 4,
        date: "2026-02-02",
        title: "Buena, solo el cable es corto",
        body: "Funciona perfecto todos los días. Mi único comentario es que el cable de poder es más corto de lo que esperaba, tuve que cambiar de enchufe en la cocina.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-goteo", accent: "#4A5240", alt: "Cafetera de goteo Directo 12 en tono oliva" },
    compatibleAccessorySlugs: ["filtros-papel-n4", "filtro-reutilizable-malla"],
  },
  {
    slug: "cafetera-goteo-directo-6-compacta",
    name: "Cafetera de Goteo Directo 6 Compacta",
    categorySlug: "cafeteras",
    tagline: "6 tazas en un cuerpo angosto para mesones chicos.",
    description:
      "Pensada para departamentos de un ambiente: base de solo 15 cm de ancho, jarra de 0,75 L y apagado automático a los 20 minutos para no preocuparte si sales corriendo.",
    price: 27990,
    installments: { count: 3, amount: 9330 },
    readyInMinutes: 3,
    coffeeType: "molido",
    dimensionsCm: { width: 15, depth: 19, height: 28 },
    availability: "en-stock",
    stockUnits: 21,
    isNew: true,
    createdAt: "2026-06-02",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 12, sku: "HP-CGD6-NEG" },
      { id: "porcelana", label: "Blanco porcelana", swatch: "#F7F6F3", priceDelta: 0, stock: 9, sku: "HP-CGD6-POR" },
    ],
    specs: [
      { label: "Capacidad", value: "6 tazas (0,75 L)" },
      { label: "Café que acepta", value: "Molido tipo filtro" },
      { label: "Filtro", value: "Permanente incluido" },
      { label: "Potencia", value: "600 W" },
      { label: "Apagado automático", value: "Sí, a los 20 minutos" },
      { label: "Lavado", value: "Jarra y filtro aptos para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Entra en una repisa angosta?",
        answer: "Sí, la base mide solo 15 cm de ancho, pensada para cocinas americanas y mesones compartidos.",
      },
      {
        question: "¿Sirve para una sola taza grande?",
        answer: "Sí, puedes preparar menos cantidad de agua y café; la placa mantiene la temperatura igual aunque la jarra no esté llena.",
      },
      {
        question: "¿Hace ruido al preparar?",
        answer: "Emite un burbujeo normal de cafetera de goteo, similar al de un hervidor, y dura los mismos 3 minutos del ciclo.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Camila Reyes",
        comuna: "Independencia",
        rating: 5,
        date: "2026-06-20",
        title: "Perfecta para depto de un ambiente",
        body: "Vivo sola en un estudio y esta cafetera no me come el mesón. La dejo lista la noche anterior con el temporizador y despierto con el aroma.",
        verified: true,
      },
      {
        id: "r2",
        author: "Ignacio Bravo",
        comuna: "Estación Central",
        rating: 4,
        date: "2026-04-11",
        title: "Compacta y rápida",
        body: "Hace poco más de dos tazas grandes de una vez. Para lo que necesitaba en la mañana antes del pega es suficiente.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-goteo", accent: "#14110F", alt: "Cafetera de goteo Directo 6 compacta en negro mate" },
    compatibleAccessorySlugs: ["filtros-papel-n4", "filtro-reutilizable-malla"],
  },
  {
    slug: "cafetera-capsula-rapida-multi",
    name: "Cafetera de Cápsulas Rápida Multi",
    categorySlug: "cafeteras",
    tagline: "Compatible con cápsulas Dolce Gusto®, lista en 1 minuto.",
    description:
      "Sistema de presión que calienta y sirve en menos de un minuto. Compatible con cápsulas Dolce Gusto® y con las cápsulas reutilizables Hora Punta si prefieres usar tu propio café molido.",
    price: 49990,
    compareAtPrice: 56990,
    installments: { count: 3, amount: 16664 },
    readyInMinutes: 1,
    coffeeType: "capsula",
    capsuleCompatibility: ["Dolce Gusto®", "Cápsulas reutilizables Hora Punta"],
    dimensionsCm: { width: 13, depth: 25, height: 26 },
    availability: "en-stock",
    stockUnits: 40,
    isBestSeller: true,
    createdAt: "2025-01-20",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 22, sku: "HP-CCM-NEG" },
      { id: "oliva", label: "Verde oliva", swatch: "#4A5240", priceDelta: 0, stock: 18, sku: "HP-CCM-OLI" },
    ],
    specs: [
      { label: "Sistema", value: "Presión por cápsula, 15 bar" },
      { label: "Café que acepta", value: "Cápsulas Dolce Gusto® o reutilizables" },
      { label: "Estanque de agua", value: "0,8 L extraíble" },
      { label: "Potencia", value: "1450 W" },
      { label: "Apagado automático", value: "Sí, a los 5 minutos" },
      { label: "Lavado", value: "Estanque y bandeja recolectora aptos para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve con cápsulas Dolce Gusto?",
        answer: "Sí, el sistema está diseñado específicamente para el formato de cápsula Dolce Gusto®, incluidas las variedades grandes tipo latte.",
      },
      {
        question: "¿Puedo usar mi propio café molido?",
        answer: "Sí, con las cápsulas reutilizables Hora Punta (se venden por separado) puedes rellenar con el café molido que prefieras.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "Es angosta de frente (13 cm) pero larga de fondo (25 cm) por el brazo de la cápsula; conviene dejarla pegada a la pared.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Fernanda Ortiz",
        comuna: "Providencia",
        rating: 5,
        date: "2026-05-30",
        title: "Un minuto real, no exagera",
        body: "La cronometré: desde que aprieto el botón hasta que tengo el café en la taza pasa un minuto. Salgo de la ducha, la enciendo, y cuando termino de vestirme ya está listo.",
        verified: true,
      },
      {
        id: "r2",
        author: "Diego Toledo",
        comuna: "Vitacura",
        rating: 5,
        date: "2026-03-18",
        title: "Las cápsulas reutilizables valen la pena",
        body: "Compré el set de cápsulas reutilizables aparte y ahora uso mi café molido de siempre. Se limpia fácil con agua después de cada uso.",
        verified: true,
      },
      {
        id: "r3",
        author: "Valentina Rojas",
        comuna: "La Florida",
        rating: 4,
        date: "2025-11-05",
        title: "Muy buena, el estanque es chico",
        body: "Para dos personas en la casa el estanque de 0,8 L dura poco y hay que rellenarlo casi a diario. Fuera de eso funciona perfecto.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-capsula", accent: "#4A5240", alt: "Cafetera de cápsulas Rápida Multi en verde oliva" },
    compatibleAccessorySlugs: ["capsulas-reutilizables-multi"],
  },
  {
    slug: "cafetera-capsula-rapida-uno",
    name: "Cafetera de Cápsulas Rápida Uno",
    categorySlug: "cafeteras",
    tagline: "Compatible con cápsulas Nespresso Original®.",
    description:
      "Formato compacto pensado para el sistema de cápsulas Nespresso Original®. Bomba de 19 bar, calienta en 25 segundos y tiene dos tamaños de taza preconfigurados.",
    price: 54990,
    installments: { count: 3, amount: 18330 },
    readyInMinutes: 1,
    coffeeType: "capsula",
    capsuleCompatibility: ["Nespresso Original®"],
    dimensionsCm: { width: 11, depth: 32, height: 25 },
    availability: "pocas-unidades",
    stockUnits: 6,
    createdAt: "2025-08-14",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 6, sku: "HP-CCU-NEG" },
    ],
    specs: [
      { label: "Sistema", value: "Presión por cápsula, 19 bar" },
      { label: "Café que acepta", value: "Cápsulas Nespresso Original®" },
      { label: "Estanque de agua", value: "0,6 L extraíble" },
      { label: "Potencia", value: "1150 W" },
      { label: "Tamaños de taza", value: "40 ml y 110 ml" },
      { label: "Lavado", value: "Estanque y bandeja recolectora aptos para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve con cápsulas Dolce Gusto?",
        answer: "No, este modelo funciona solo con el formato Nespresso Original®. Para Dolce Gusto® revisa la Cafetera de Cápsulas Rápida Multi.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "Es la más angosta de nuestras cafeteras de cápsula (11 cm), pero necesita 32 cm de fondo por el depósito de cápsulas usadas.",
      },
      {
        question: "¿Qué pasa si llega fallada?",
        answer: "La cambiamos sin costo dentro de los primeros 30 días. Revisa el detalle en nuestra página de cambios y garantía.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Matías Contreras",
        comuna: "Las Condes",
        rating: 5,
        date: "2026-01-22",
        title: "Silenciosa y rápida",
        body: "La bomba hace menos ruido de lo que esperaba y en menos de 30 segundos ya tengo el café servido antes de salir a la oficina.",
        verified: true,
      },
      {
        id: "r2",
        author: "Constanza Leiva",
        comuna: "Macul",
        rating: 4,
        date: "2025-10-09",
        title: "Buena pero quedan pocas en stock",
        body: "Tuve que esperar una semana porque estaba con pocas unidades. La cafetera en sí funciona muy bien y es fácil de limpiar.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-capsula", accent: "#14110F", alt: "Cafetera de cápsulas Rápida Uno en negro mate" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "cafetera-italiana-mini-3",
    name: "Cafetera Italiana Mini 3",
    categorySlug: "cafeteras",
    tagline: "3 tazas (150 ml) en aluminio, para cocina a gas o eléctrica.",
    description:
      "La cafetera italiana clásica de siempre, en aluminio liviano. Ideal si vives sola/o o si quieres un café cargado sin depender de electricidad ni cápsulas.",
    price: 14990,
    installments: null,
    readyInMinutes: 5,
    coffeeType: "molido",
    dimensionsCm: { width: 10, depth: 10, height: 16 },
    availability: "en-stock",
    stockUnits: 52,
    createdAt: "2024-11-01",
    variants: [
      { id: "unico", label: "Único", priceDelta: 0, stock: 52, sku: "HP-CIM3-ALU" },
    ],
    specs: [
      { label: "Capacidad", value: "3 tazas (150 ml)" },
      { label: "Café que acepta", value: "Molido fino tipo italiana" },
      { label: "Material", value: "Aluminio" },
      { label: "Cocinas compatibles", value: "Gas y eléctrica (no apta para inducción)" },
      { label: "Lavado", value: "Lavar a mano, no apta para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve en cocina de inducción?",
        answer: "No, el aluminio no es compatible con inducción. Para eso revisa la Cafetera Italiana Full 6 Inducción en acero.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "No se recomienda: el aluminio se opaca con el detergente de máquina. Lávala a mano con agua tibia y sin jabón fuerte.",
      },
      {
        question: "¿Cuánto café molido necesita?",
        answer: "El embudo se llena al ras sin apretar, aproximadamente 15-18 g de café molido fino para las 3 tazas.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Rodrigo Peña",
        comuna: "Recoleta",
        rating: 5,
        date: "2025-09-12",
        title: "La de toda la vida",
        body: "Igual a la que tenía mi abuela pero nueva. Liviana, fácil de armar y el café sale cargado como me gusta.",
        verified: true,
      },
      {
        id: "r2",
        author: "Bárbara Salinas",
        comuna: "Quinta Normal",
        rating: 4,
        date: "2025-06-27",
        title: "Buena para uno o dos",
        body: "Rinde justo para mi taza grande de la mañana. Se calienta rápido en la cocina a gas.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-italiana", accent: "#6E6A64", alt: "Cafetera italiana Mini 3 en aluminio" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "cafetera-italiana-full-6-induccion",
    name: "Cafetera Italiana Full 6 Inducción",
    categorySlug: "cafeteras",
    tagline: "6 tazas (300 ml) en acero inoxidable, apta para inducción.",
    description:
      "Versión en acero inoxidable de la cafetera italiana, con base compatible con cocinas de inducción, vitrocerámica, gas y eléctrica. Mango ergonómico que no se calienta.",
    price: 22990,
    installments: null,
    readyInMinutes: 6,
    coffeeType: "molido",
    dimensionsCm: { width: 12, depth: 12, height: 20 },
    availability: "en-stock",
    stockUnits: 27,
    createdAt: "2025-05-19",
    variants: [
      { id: "unico", label: "Único", priceDelta: 0, stock: 27, sku: "HP-CIF6-ACE" },
    ],
    specs: [
      { label: "Capacidad", value: "6 tazas (300 ml)" },
      { label: "Café que acepta", value: "Molido fino tipo italiana" },
      { label: "Material", value: "Acero inoxidable 18/10" },
      { label: "Cocinas compatibles", value: "Inducción, vitrocerámica, gas y eléctrica" },
      { label: "Lavado", value: "Apta para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "Sí, a diferencia de las italianas de aluminio, esta versión en acero inoxidable es apta para lavavajillas.",
      },
      {
        question: "¿Funciona en inducción?",
        answer: "Sí, la base está fabricada con disco difusor especial para inducción, además de gas, vitrocerámica y eléctrica.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "Es compacta (12 x 12 cm de base, 20 cm de alto), pensada para guardarla en un colgador o mueble bajo.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Josefina Aranda",
        comuna: "Ñuñoa",
        rating: 5,
        date: "2026-02-14",
        title: "Por fin una italiana para inducción",
        body: "Cambié la cocina a inducción y pensé que iba a tener que dejar mi café italiano. Esta funciona perfecto y el mango no quema.",
        verified: true,
      },
      {
        id: "r2",
        author: "Tomás Figueroa",
        comuna: "Peñalolén",
        rating: 5,
        date: "2025-12-03",
        title: "Se ve premium y rinde",
        body: "El acero se ve mucho mejor que el aluminio y de paso se puede lavar en el lavavajillas, que era lo que más quería.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-italiana", accent: "#B07A4C", alt: "Cafetera italiana Full 6 en acero con detalle cobre" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "cafetera-espresso-compacta-turno",
    name: "Cafetera Espresso Compacta Turno",
    categorySlug: "cafeteras",
    tagline: "Espresso con vaporizador de leche en un cuerpo de 15 cm de ancho.",
    description:
      "Para quien quiere un espresso con leche vaporizada sin ocupar medio mesón. Acepta café molido fino o pastillas ESE. Vaporizador manual para leche caliente con espuma en menos de un minuto.",
    price: 89990,
    compareAtPrice: 104990,
    installments: { count: 3, amount: 29997 },
    readyInMinutes: 2,
    coffeeType: "molido",
    dimensionsCm: { width: 15, depth: 28, height: 30 },
    availability: "en-stock",
    stockUnits: 14,
    isBestSeller: true,
    createdAt: "2025-04-08",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 8, sku: "HP-CET-NEG" },
      { id: "acero", label: "Acero cepillado", swatch: "#6E6A64", priceDelta: 5000, stock: 6, sku: "HP-CET-ACE" },
    ],
    specs: [
      { label: "Sistema", value: "Bomba de 15 bar" },
      { label: "Café que acepta", value: "Molido fino o pastillas ESE de 44 mm" },
      { label: "Vaporizador", value: "Manual, para leche caliente y espuma" },
      { label: "Estanque de agua", value: "1 L extraíble" },
      { label: "Potencia", value: "1350 W" },
      { label: "Lavado", value: "Portafiltro y bandeja aptos para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve con pastillas ESE?",
        answer: "Sí, el portafiltro incluye un adaptador para pastillas ESE de 44 mm además del filtro para café molido.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "15 cm de ancho por 28 cm de fondo; el vaporizador se pliega hacia el costado para guardarla pegada a la pared.",
      },
      {
        question: "¿Es difícil de limpiar el vaporizador?",
        answer: "Se limpia pasando agua caliente por la boquilla apenas terminas de usarlo, antes de que la leche se seque. Toma menos de un minuto.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Sofía Herrera",
        comuna: "Providencia",
        rating: 5,
        date: "2026-04-25",
        title: "Café con leche antes del teletrabajo",
        body: "La tengo hace 3 meses y la uso todos los días antes de conectarme. El vaporizador cuesta un poco agarrarle la mano las primeras veces.",
        verified: true,
      },
      {
        id: "r2",
        author: "Nicolás Zúñiga",
        comuna: "Vitacura",
        rating: 4,
        date: "2026-01-30",
        title: "Vale la inversión",
        body: "Es la más cara del catálogo pero se nota la diferencia en firmeza y en la espuma de leche. El tamaño sí es compacto como dice.",
        verified: true,
      },
      {
        id: "r3",
        author: "Millaray Quispe",
        comuna: "San Bernardo",
        rating: 5,
        date: "2025-11-19",
        title: "Reemplazó mi ida diaria a la cafetería",
        body: "Se pagó sola en dos meses de no comprar café afuera. Los primeros días practiqué la espuma pero ahora me sale directo.",
        verified: true,
      },
    ],
    image: { illustration: "cafetera-espresso", accent: "#4A5240", alt: "Cafetera espresso compacta Turno con vaporizador" },
    compatibleAccessorySlugs: ["jarra-medidora-precision"],
  },

  // ---- SANDWICHERAS Y CALIENTA-DESAYUNOS ------------------------------------
  {
    slug: "sandwichera-doble-placa-rapida",
    name: "Sandwichera Doble Placa Rápida",
    categorySlug: "sandwicheras",
    tagline: "2 sandwiches a la vez, listos en 4 minutos.",
    description:
      "Placas antiadherentes profundas para que el queso no se escape por los bordes. Luz indicadora de listo y cierre con traba para guardarla parada sin que se abra.",
    price: 24990,
    installments: null,
    readyInMinutes: 4,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 28, depth: 24, height: 8 },
    availability: "en-stock",
    stockUnits: 38,
    isBestSeller: true,
    createdAt: "2025-02-11",
    variants: [
      { id: "negro", label: "Negro", swatch: "#14110F", priceDelta: 0, stock: 22, sku: "HP-SDR-NEG" },
      { id: "acero", label: "Acero", swatch: "#6E6A64", priceDelta: 0, stock: 16, sku: "HP-SDR-ACE" },
    ],
    specs: [
      { label: "Capacidad", value: "2 sandwiches simultáneos" },
      { label: "Placas", value: "Antiadherentes, fijas y profundas" },
      { label: "Potencia", value: "750 W" },
      { label: "Indicador", value: "Luz de encendido y de listo" },
      { label: "Guardado", value: "Traba vertical para guardar de canto" },
      { label: "Lavado", value: "Placas no removibles, limpiar con paño húmedo en frío" },
    ],
    faqs: [
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "Las placas no son removibles, así que no va al lavavajillas. Se limpia con un paño húmedo una vez que se enfría por completo.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "28 x 24 cm abierta para usar y se guarda de canto gracias a la traba, ocupando solo 8 cm de ancho en la repisa.",
      },
      {
        question: "¿Sirve para otras cosas además de sandwich?",
        answer: "Sí, funciona bien para calentar tostadas con relleno, quesadillas y paninis con pan más grueso.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Antonia Vergara",
        comuna: "La Reina",
        rating: 5,
        date: "2026-03-02",
        title: "Se guarda parada, gran diferencia",
        body: "En mi cocina chica cualquier aparato que no se pueda guardar de canto no me sirve. Esta se traba cerrada y cabe en el espacio entre el refrigerador y el mueble.",
        verified: true,
      },
      {
        id: "r2",
        author: "Cristóbal Muñoz",
        comuna: "Maipú",
        rating: 4,
        date: "2025-10-21",
        title: "Rápida y prende la luz de listo",
        body: "Me gusta que avisa cuando está lista, así no tengo que estar adivinando. El único punto es que hay que estar atento para no dorar de más.",
        verified: true,
      },
    ],
    image: { illustration: "sandwichera", accent: "#14110F", alt: "Sandwichera doble Placa Rápida en negro" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "calienta-desayuno-combo-am",
    name: "Calienta-Desayuno Combo AM",
    categorySlug: "sandwicheras",
    tagline: "Placas intercambiables: sandwich, waffle y plancha lisa.",
    description:
      "Tres placas antiadherentes intercambiables en un solo cuerpo: sandwichera, waffle belga y plancha lisa para huevo o tocino. Se cambian sin herramientas en segundos.",
    price: 32990,
    compareAtPrice: 37990,
    installments: { count: 3, amount: 10997 },
    readyInMinutes: 5,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 30, depth: 26, height: 9 },
    availability: "en-stock",
    stockUnits: 19,
    isNew: true,
    createdAt: "2026-05-05",
    variants: [
      { id: "unico", label: "Único", priceDelta: 0, stock: 19, sku: "HP-CAM-NEG" },
    ],
    specs: [
      { label: "Placas incluidas", value: "Sandwich, waffle belga y plancha lisa" },
      { label: "Cambio de placas", value: "Sin herramientas, con traba de liberación" },
      { label: "Potencia", value: "900 W" },
      { label: "Indicador", value: "Luz de encendido y de listo" },
      { label: "Lavado", value: "Placas removibles aptas para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Las placas se pueden lavar en lavavajillas?",
        answer: "Sí, las tres placas son removibles y aptas para lavavajillas, a diferencia de una sandwichera de placas fijas.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "30 x 26 cm de base; las placas que no estás usando se guardan apiladas dentro de una funda que viene incluida.",
      },
      {
        question: "¿Cuánto se demora en calentar antes de usar?",
        answer: "La luz de listo se enciende entre 2 y 3 minutos después de conectarla, y cada tanda de comida toma 4 a 5 minutos más.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Daniela Concha",
        comuna: "Providencia",
        rating: 5,
        date: "2026-06-01",
        title: "Tres aparatos en uno, la mejor compra del año",
        body: "Antes tenía sandwichera y wafflera por separado y no cabían las dos en la cocina. Ahora tengo un solo aparato con tres placas que guardo en un cajón.",
        verified: true,
      },
      {
        id: "r2",
        author: "Felipe Yáñez",
        comuna: "Puente Alto",
        rating: 4,
        date: "2026-05-20",
        title: "Muy buena, cambia rápido de placa",
        body: "El sistema para sacar y poner las placas es simple y no se calienta al tocarlo. Le doy 4 estrellas porque el cable podría ser más largo.",
        verified: true,
      },
    ],
    image: { illustration: "calienta-desayuno", accent: "#B07A4C", alt: "Calienta-desayuno Combo AM con placa de waffle" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "tostador-directo-toast-2",
    name: "Tostador Directo Toast 2 Ranuras",
    categorySlug: "sandwicheras",
    tagline: "2 ranuras extra anchas, 6 niveles de tueste.",
    description:
      "Tostador clásico de 2 ranuras anchas que reciben pan de molde, pan de campo en rodajas y bagels. Bandeja recolectora de migas extraíble para limpiar en segundos.",
    price: 19990,
    installments: null,
    readyInMinutes: 3,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 27, depth: 17, height: 20 },
    availability: "en-stock",
    stockUnits: 45,
    createdAt: "2025-01-15",
    variants: [
      { id: "negro", label: "Negro", swatch: "#14110F", priceDelta: 0, stock: 25, sku: "HP-TDT-NEG" },
      { id: "porcelana", label: "Blanco porcelana", swatch: "#F7F6F3", priceDelta: 0, stock: 20, sku: "HP-TDT-POR" },
    ],
    specs: [
      { label: "Ranuras", value: "2, extra anchas (para bagel y pan de campo)" },
      { label: "Niveles de tueste", value: "6" },
      { label: "Potencia", value: "850 W" },
      { label: "Bandeja de migas", value: "Extraíble" },
      { label: "Función cancelar", value: "Sí, botón de parada de emergencia" },
    ],
    faqs: [
      {
        question: "¿Entra pan de campo o solo de molde?",
        answer: "Las ranuras son extra anchas (3,5 cm), así que reciben tanto pan de molde como rodajas de pan de campo o mitades de bagel.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "No, el cuerpo tiene resistencias eléctricas. Solo la bandeja de migas se puede lavar con agua y jabón, aparte, y secar bien antes de volver a instalarla.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "27 cm de ancho por 17 cm de fondo, similar al espacio que ocupa una tabla de cortar apoyada de canto.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Gabriela Soto",
        comuna: "Santiago",
        rating: 5,
        date: "2025-08-30",
        title: "Simple y hace lo que promete",
        body: "No busco nada sofisticado en un tostador, solo que tueste parejo y no se demore. Este cumple y la bandeja de migas facilita la limpieza.",
        verified: true,
      },
      {
        id: "r2",
        author: "Sebastián Molina",
        comuna: "Quilicura",
        rating: 4,
        date: "2025-05-17",
        title: "Bueno, ranuras anchas de verdad",
        body: "Por fin un tostador donde entra el pan amasado sin tener que cortarlo en rebanadas finas. El nivel 3 de tueste es mi punto ideal.",
        verified: true,
      },
    ],
    image: { illustration: "tostador", accent: "#6E6A64", alt: "Tostador Directo Toast de 2 ranuras" },
    compatibleAccessorySlugs: [],
  },

  // ---- VASOS TÉRMICOS Y TERMOS ----------------------------------------------
  {
    slug: "vaso-termico-traslado-400",
    name: "Vaso Térmico Traslado 400",
    categorySlug: "vasos-termicos",
    tagline: "400 ml, mantiene caliente 5 horas y frío 8 horas.",
    description:
      "Doble pared de acero inoxidable al vacío. Tapa antiderrame con seguro de una mano, pensada para llevar en la mochila o el bolso sin miedo a que se abra.",
    price: 12990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 8, depth: 8, height: 18 },
    availability: "en-stock",
    stockUnits: 61,
    isBestSeller: true,
    createdAt: "2025-01-05",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 25, sku: "HP-VT400-NEG" },
      { id: "oliva", label: "Verde oliva", swatch: "#4A5240", priceDelta: 0, stock: 21, sku: "HP-VT400-OLI" },
      { id: "cobre", label: "Cobre cepillado", swatch: "#B07A4C", priceDelta: 1500, stock: 15, sku: "HP-VT400-COB" },
    ],
    specs: [
      { label: "Capacidad", value: "400 ml" },
      { label: "Retención de temperatura", value: "5 horas caliente / 8 horas frío" },
      { label: "Material", value: "Acero inoxidable doble pared al vacío" },
      { label: "Tapa", value: "Antiderrame con seguro de una mano" },
      { label: "Lavado", value: "Lavar a mano, tapa apta para lavavajillas en rejilla superior" },
    ],
    faqs: [
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "El cuerpo se lava a mano para no dañar el vacío entre las paredes; la tapa sí es apta para el lavavajillas en la rejilla superior.",
      },
      {
        question: "¿Cabe en el portavasos del auto?",
        answer: "Sí, sus 8 cm de diámetro entran en la mayoría de los portavasos estándar de auto.",
      },
      {
        question: "¿Realmente aguanta 5 horas caliente?",
        answer: "Sí, medido desde que se sirve el líquido a punto de hervir hasta que baja de 60°C, en condiciones de ambiente normal.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Rocío Fuentes",
        comuna: "Ñuñoa",
        rating: 5,
        date: "2026-04-02",
        title: "Llega calentito hasta la oficina",
        body: "Salgo de la casa a las 7:15 y cuando llego a la pega a las 8 el café todavía está caliente. La tapa no bota ni una gota en la mochila.",
        verified: true,
      },
      {
        id: "r2",
        author: "Andrés Pizarro",
        comuna: "Macul",
        rating: 5,
        date: "2026-02-19",
        title: "El color oliva se ve mejor en persona",
        body: "Dudé entre el negro y el oliva, elegí oliva y no me arrepiento. El tamaño 400 es justo para mi termo diario.",
        verified: true,
      },
    ],
    image: { illustration: "vaso-termico", accent: "#4A5240", alt: "Vaso térmico Traslado 400 en verde oliva" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "vaso-termico-traslado-590",
    name: "Vaso Térmico Traslado 590",
    categorySlug: "vasos-termicos",
    tagline: "590 ml, el tamaño grande para no repetir a media mañana.",
    description:
      "La misma tecnología de doble pared al vacío del Traslado 400, en un tamaño de 590 ml para quienes toman más de una taza antes del almuerzo.",
    price: 14990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 9, depth: 9, height: 22 },
    availability: "en-stock",
    stockUnits: 47,
    createdAt: "2025-01-05",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 20, sku: "HP-VT590-NEG" },
      { id: "oliva", label: "Verde oliva", swatch: "#4A5240", priceDelta: 0, stock: 17, sku: "HP-VT590-OLI" },
      { id: "cobre", label: "Cobre cepillado", swatch: "#B07A4C", priceDelta: 1500, stock: 10, sku: "HP-VT590-COB" },
    ],
    specs: [
      { label: "Capacidad", value: "590 ml" },
      { label: "Retención de temperatura", value: "6 horas caliente / 10 horas frío" },
      { label: "Material", value: "Acero inoxidable doble pared al vacío" },
      { label: "Tapa", value: "Antiderrame con seguro de una mano" },
      { label: "Lavado", value: "Lavar a mano, tapa apta para lavavajillas en rejilla superior" },
    ],
    faqs: [
      {
        question: "¿Cabe en el portavasos del auto?",
        answer: "Es un poco más ancho que el 400 (9 cm); en la mayoría de los autos entra, pero conviene medir si tu portavasos es muy ajustado.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "El cuerpo se lava a mano; la tapa es apta para lavavajillas en la rejilla superior.",
      },
      {
        question: "¿Qué diferencia tiene con el de 400 ml además del tamaño?",
        answer: "Ninguna otra: mismo material, misma tapa y mismos colores. Solo cambia la capacidad y el tiempo de retención de calor, algo mayor por el volumen.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Loreto Campos",
        comuna: "San Miguel",
        rating: 5,
        date: "2026-01-11",
        title: "Justo para no repetir café a las 11",
        body: "Con el de 400 me quedaba corto a media mañana. Este 590 me dura hasta el almuerzo sin tener que volver a la cocina.",
        verified: true,
      },
      {
        id: "r2",
        author: "Emilio Vidal",
        comuna: "Providencia",
        rating: 4,
        date: "2025-11-28",
        title: "Grande pero no pesado",
        body: "Pensé que iba a ser incómodo de cargar por el tamaño pero es liviano. Se lo recomiendo a quien toma harto café en el día.",
        verified: true,
      },
    ],
    image: { illustration: "vaso-termico", accent: "#B07A4C", alt: "Vaso térmico Traslado 590 en cobre cepillado" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "termo-jornada-750",
    name: "Termo Jornada 750",
    categorySlug: "vasos-termicos",
    tagline: "750 ml, mantiene caliente 12 horas para toda la jornada.",
    description:
      "Termo de boca ancha para llenar con hielo o servir directo sin embudo. Doble pared de acero inoxidable que mantiene la temperatura durante toda una jornada de trabajo híbrido.",
    price: 18990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 9, depth: 9, height: 27 },
    availability: "en-stock",
    stockUnits: 33,
    isBestSeller: true,
    createdAt: "2025-03-22",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 15, sku: "HP-TJ750-NEG" },
      { id: "oliva", label: "Verde oliva", swatch: "#4A5240", priceDelta: 0, stock: 18, sku: "HP-TJ750-OLI" },
    ],
    specs: [
      { label: "Capacidad", value: "750 ml" },
      { label: "Retención de temperatura", value: "12 horas caliente / 24 horas frío" },
      { label: "Material", value: "Acero inoxidable doble pared al vacío" },
      { label: "Boca", value: "Ancha, 6 cm de diámetro" },
      { label: "Lavado", value: "Lavar a mano" },
    ],
    faqs: [
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "No, para conservar el vacío entre las paredes se recomienda lavar a mano con agua tibia y un cepillo de mango largo.",
      },
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "Es alto (27 cm) pero angosto (9 cm de diámetro), entra parado en la puerta de la mayoría de los refrigeradores.",
      },
      {
        question: "¿Realmente mantiene caliente 12 horas?",
        answer: "Sí, es el tiempo medido desde que se llena con líquido cercano a hervir hasta que baja de 60°C, ideal para una jornada completa fuera de casa.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Paula Iturra",
        comuna: "Vitacura",
        rating: 5,
        date: "2026-03-15",
        title: "Aguanta toda la jornada híbrida",
        body: "Lo lleno en la mañana y lo uso hasta que vuelvo a la casa en la tarde. Sigue tibio incluso a esa hora.",
        verified: true,
      },
      {
        id: "r2",
        author: "Gonzalo Espinoza",
        comuna: "La Florida",
        rating: 5,
        date: "2025-12-20",
        title: "La boca ancha hace la diferencia",
        body: "Se llena directo de la jarra sin necesidad de embudo y se lava fácil por dentro con un cepillo normal de botella.",
        verified: true,
      },
    ],
    image: { illustration: "termo", accent: "#4A5240", alt: "Termo Jornada 750 en verde oliva" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "termo-jornada-1000",
    name: "Termo Jornada 1000",
    categorySlug: "vasos-termicos",
    tagline: "1 litro, mantiene caliente 12 horas.",
    description:
      "El hermano grande del Termo Jornada, para quien comparte con alguien más o simplemente toma harta agua caliente o café en el día. Mismo diseño de boca ancha y doble pared al vacío.",
    price: 21990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 10, depth: 10, height: 31 },
    availability: "pocas-unidades",
    stockUnits: 8,
    createdAt: "2025-03-22",
    variants: [
      { id: "negro", label: "Negro mate", swatch: "#14110F", priceDelta: 0, stock: 5, sku: "HP-TJ1000-NEG" },
      { id: "oliva", label: "Verde oliva", swatch: "#4A5240", priceDelta: 0, stock: 3, sku: "HP-TJ1000-OLI" },
    ],
    specs: [
      { label: "Capacidad", value: "1000 ml" },
      { label: "Retención de temperatura", value: "12 horas caliente / 24 horas frío" },
      { label: "Material", value: "Acero inoxidable doble pared al vacío" },
      { label: "Boca", value: "Ancha, 6 cm de diámetro" },
      { label: "Lavado", value: "Lavar a mano" },
    ],
    faqs: [
      {
        question: "¿Cuánto ocupa en el mesón?",
        answer: "Es el más alto del catálogo (31 cm); conviene guardarlo parado en un rincón o dentro de un mueble alto.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "No, se recomienda lavar a mano para no dañar el vacío entre las paredes de acero.",
      },
      {
        question: "¿Es muy pesado lleno?",
        answer: "Vacío pesa 420 g; lleno con 1 litro de líquido llega a cerca de 1,4 kg, similar a una botella grande de bebida.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Trinidad Bustos",
        comuna: "Colina",
        rating: 5,
        date: "2026-02-08",
        title: "Perfecto para compartir en la casa",
        body: "Lo llenamos entre mi pareja y yo en la mañana y nos rinde a los dos. Mantiene la temperatura increíble.",
        verified: true,
      },
      {
        id: "r2",
        author: "Álvaro Reinoso",
        comuna: "Rancagua",
        rating: 4,
        date: "2025-10-30",
        title: "Grande y bueno, pesa harto lleno",
        body: "Cumple con la temperatura pero al ser 1 litro se nota el peso en la mochila. Aun así lo prefiero antes que rellenar dos veces.",
        verified: true,
      },
    ],
    image: { illustration: "termo", accent: "#14110F", alt: "Termo Jornada 1000 en negro mate" },
    compatibleAccessorySlugs: [],
  },

  // ---- ACCESORIOS ------------------------------------------------------------
  {
    slug: "filtros-papel-n4",
    name: "Filtros de Papel N°4 (x100)",
    categorySlug: "accesorios",
    tagline: "Compatibles con las cafeteras de goteo Directo 12 y Directo 6.",
    description:
      "Filtros de papel blanqueados sin cloro, formato cono N°4. Compatibles con la mayoría de las cafeteras de goteo del mercado, incluidas ambas Directo de Hora Punta.",
    price: 3990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 12, depth: 4, height: 16 },
    availability: "en-stock",
    stockUnits: 120,
    createdAt: "2025-01-05",
    variants: [
      { id: "x40", label: "Paquete x40", priceDelta: -1500, stock: 60, sku: "HP-FN4-40" },
      { id: "x100", label: "Paquete x100", priceDelta: 0, stock: 60, sku: "HP-FN4-100" },
    ],
    specs: [
      { label: "Formato", value: "Cono N°4" },
      { label: "Material", value: "Papel blanqueado sin cloro" },
      { label: "Compatibilidad", value: "Cafeteras de goteo con filtro cono N°4" },
    ],
    faqs: [
      {
        question: "¿Sirve con la Cafetera Directo 12?",
        answer: "Sí, aunque la Directo 12 trae filtro permanente incluido, puedes usar este filtro de papel si prefieres no lavar el filtro cada vez.",
      },
      {
        question: "¿Sirve con otras marcas de cafetera?",
        answer: "Sí, el formato cono N°4 es estándar en la mayoría de las cafeteras de goteo del mercado, no solo en las de Hora Punta.",
      },
      {
        question: "¿Cómo se guardan para que no se humedezcan?",
        answer: "Vienen en una caja con tapa; te recomendamos guardarla cerrada, lejos de la humedad de la cocina, cerca de la cafetera.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Marcela Toro",
        comuna: "Ñuñoa",
        rating: 5,
        date: "2026-05-02",
        title: "Rinden harto",
        body: "Los uso a diario en mi Directo 6 y el paquete de 100 me dura más de tres meses.",
        verified: true,
      },
    ],
    image: { illustration: "filtros", accent: "#6E6A64", alt: "Paquete de filtros de papel N°4" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "filtro-reutilizable-malla",
    name: "Filtro Reutilizable de Malla N°4",
    categorySlug: "accesorios",
    tagline: "Para dejar de comprar filtros de papel.",
    description:
      "Filtro de malla de acero inoxidable, formato cono N°4, compatible con las cafeteras de goteo Directo 12 y Directo 6. Se enjuaga con agua después de cada uso.",
    price: 7990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 11, depth: 11, height: 10 },
    availability: "en-stock",
    stockUnits: 40,
    createdAt: "2025-06-10",
    variants: [{ id: "unico", label: "Único", priceDelta: 0, stock: 40, sku: "HP-FRM-N4" }],
    specs: [
      { label: "Formato", value: "Cono N°4" },
      { label: "Material", value: "Malla de acero inoxidable" },
      { label: "Compatibilidad", value: "Cafeteras Directo 12 y Directo 6" },
      { label: "Lavado", value: "Apto para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "Sí, es apto para lavavajillas, aunque un enjuague rápido bajo la llave después de cada uso alcanza para el día a día.",
      },
      {
        question: "¿Cambia el sabor del café respecto al filtro de papel?",
        answer: "El café queda un poco más cargado porque pasan más aceites naturales, sin el sabor a papel que a veces queda si el filtro no se enjuaga antes.",
      },
      {
        question: "¿Sirve en otras cafeteras que no sean Hora Punta?",
        answer: "Sí, cualquier cafetera de goteo con soporte cono N°4 es compatible.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Ismael Vera",
        comuna: "Independencia",
        rating: 5,
        date: "2026-06-18",
        title: "Dejé de comprar filtros de papel",
        body: "Se paga solo en un par de meses de no comprar cajas de filtros. Lo enjuago apenas termino de usarlo y queda listo para el otro día.",
        verified: true,
      },
    ],
    image: { illustration: "filtros", accent: "#4A5240", alt: "Filtro reutilizable de malla en tono oliva" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "capsulas-reutilizables-multi",
    name: "Set 2 Cápsulas Reutilizables Multi",
    categorySlug: "accesorios",
    tagline: "Compatibles con Dolce Gusto®, para usar tu propio café molido.",
    description:
      "Dos cápsulas de plástico resistente con filtro de malla lavable. Se llenan con el café molido que prefieras y funcionan en cualquier cafetera compatible con el sistema Dolce Gusto®.",
    price: 9990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "capsula",
    capsuleCompatibility: ["Dolce Gusto®"],
    dimensionsCm: { width: 10, depth: 6, height: 8 },
    availability: "en-stock",
    stockUnits: 55,
    createdAt: "2025-07-01",
    variants: [
      { id: "x2", label: "Set x2", priceDelta: 0, stock: 30, sku: "HP-CRM-2" },
      { id: "x4", label: "Set x4", priceDelta: 8000, stock: 25, sku: "HP-CRM-4" },
    ],
    specs: [
      { label: "Compatibilidad", value: "Cafeteras sistema Dolce Gusto®" },
      { label: "Material", value: "Plástico libre de BPA con filtro de malla de acero" },
      { label: "Café que acepta", value: "Molido, cualquier tueste" },
      { label: "Lavado", value: "Apta para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve con la Cafetera de Cápsulas Rápida Multi?",
        answer: "Sí, es exactamente el accesorio pensado para ese modelo si quieres usar tu propio café molido en vez de cápsulas desechables.",
      },
      {
        question: "¿Sirve con la Cafetera de Cápsulas Rápida Uno?",
        answer: "No, esa cafetera usa el sistema Nespresso Original®, que tiene otra forma de cápsula. Este set solo es compatible con sistema Dolce Gusto®.",
      },
      {
        question: "¿Cuánto café molido lleva cada cápsula?",
        answer: "Entre 7 y 8 gramos, similar a una cucharadita colmada de café molido.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Yasna Cortés",
        comuna: "La Florida",
        rating: 5,
        date: "2026-04-14",
        title: "Ya no compro cápsulas desechables",
        body: "Las lavo apenas las uso y las vuelvo a llenar. El café me sale igual de rico que con las cápsulas de tienda pero mucho más barato.",
        verified: true,
      },
    ],
    image: { illustration: "capsulas-reutilizables", accent: "#B07A4C", alt: "Set de cápsulas reutilizables en cobre" },
    compatibleAccessorySlugs: [],
  },
  {
    slug: "jarra-medidora-precision",
    name: "Jarra Medidora y Dosificador Precisión",
    categorySlug: "accesorios",
    tagline: "Jarra con escala en gramos y cuchara dosificadora.",
    description:
      "Jarra de acero inoxidable con escala impresa en gramos y mililitros para dosificar agua o leche, más una cuchara dosificadora de café de 10 g. Práctica para vaporizar leche o llenar la cafetera de goteo con precisión.",
    price: 8990,
    installments: null,
    readyInMinutes: 0,
    coffeeType: "no-aplica",
    dimensionsCm: { width: 9, depth: 9, height: 12 },
    availability: "agotado",
    stockUnits: 0,
    createdAt: "2025-04-08",
    variants: [{ id: "unico", label: "Único", priceDelta: 0, stock: 0, sku: "HP-JMP-ACE" }],
    specs: [
      { label: "Capacidad jarra", value: "600 ml, con escala en gramos y ml" },
      { label: "Material", value: "Acero inoxidable" },
      { label: "Incluye", value: "Cuchara dosificadora de 10 g" },
      { label: "Lavado", value: "Apta para lavavajillas" },
    ],
    faqs: [
      {
        question: "¿Sirve para vaporizar leche en la Cafetera Espresso Turno?",
        answer: "Sí, el pico angosto está pensado justo para eso: facilita verter la leche vaporizada en la taza sin derramar.",
      },
      {
        question: "¿Se puede lavar en lavavajillas?",
        answer: "Sí, tanto la jarra como la cuchara dosificadora son aptas para lavavajillas.",
      },
      {
        question: "¿Cuánto café mide la cuchara dosificadora?",
        answer: "10 gramos al ras, equivalente a una medida estándar de café molido para una taza.",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Consuelo Riquelme",
        comuna: "Providencia",
        rating: 4,
        date: "2026-03-27",
        title: "Útil para no pasarme con el agua",
        body: "La uso para medir el agua exacta de mi cafetera italiana y para vaporizar leche los fines de semana. Buena calidad de acero.",
        verified: true,
      },
    ],
    image: { illustration: "jarra-medidora", accent: "#6E6A64", alt: "Jarra medidora Precisión en acero" },
    compatibleAccessorySlugs: [],
  },
];

// ---------------------------------------------------------------------------
// Bundle destacado
// ---------------------------------------------------------------------------

export const FEATURED_BUNDLE: Bundle = {
  slug: "manana-lista",
  name: "Mañana Lista",
  tagline: "Cafetera + sandwichera + 2 vasos térmicos.",
  description:
    "El combo para dejar de improvisar en la mañana: la Cafetera de Cápsulas Rápida Multi, la Sandwichera Doble Placa Rápida y dos Vasos Térmicos Traslado 400 para salir con café y desayuno en menos de 10 minutos.",
  items: [
    { productSlug: "cafetera-capsula-rapida-multi" },
    { productSlug: "sandwichera-doble-placa-rapida" },
    { productSlug: "vaso-termico-traslado-400" },
  ],
  price: 79990,
  compareAtPrice: 104990,
  readyInMinutes: 8,
};

// ---------------------------------------------------------------------------
// Testimonios (home)
// ---------------------------------------------------------------------------

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Carolina Espinoza",
    comuna: "Ñuñoa",
    quote:
      "Trabajo híbrido y los días que voy a la oficina salgo a las 7:20. Con la cafetera de cápsulas y la sandwichera ya no desayuno parada frente al lavaplatos.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Matías Uribe",
    comuna: "Providencia",
    quote:
      "Compré el bundle Mañana Lista y fue la mejor decisión. Todo llegó en dos días y desde entonces mis mañanas duran 10 minutos, no 30.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Francisca Lagos",
    comuna: "San Miguel",
    quote:
      "El vaso térmico aguanta hasta que llego a la pega en metro y combi. Antes llegaba con el café frío, ahora llega como recién servido.",
    rating: 5,
  },
];

// ---------------------------------------------------------------------------
// Helpers de consulta
// ---------------------------------------------------------------------------

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getBestSellers(limit = 6): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug).slice(0, limit);
}

export function getAccessoriesFor(product: Product): Product[] {
  if (!product.compatibleAccessorySlugs?.length) return [];
  return product.compatibleAccessorySlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}

export type SortOption = "relevancia" | "precio-asc" | "precio-desc" | "novedad" | "mas-vendidos";

export interface CatalogFilters {
  categoria?: CategorySlug;
  precioMin?: number;
  precioMax?: number;
  tipoCafe?: CoffeeType[];
  tiempoMaximo?: number;
  disponibilidad?: Availability[];
}

export function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
  return products.filter((p) => {
    if (filters.categoria && p.categorySlug !== filters.categoria) return false;
    if (filters.precioMin != null && p.price < filters.precioMin) return false;
    if (filters.precioMax != null && p.price > filters.precioMax) return false;
    if (filters.tipoCafe?.length && !filters.tipoCafe.includes(p.coffeeType)) return false;
    if (filters.tiempoMaximo != null && p.readyInMinutes > filters.tiempoMaximo) return false;
    if (filters.disponibilidad?.length && !filters.disponibilidad.includes(p.availability)) return false;
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const copy = [...products];
  switch (sort) {
    case "precio-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "precio-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "novedad":
      return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "mas-vendidos":
      return copy.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    default:
      return copy;
  }
}

export function getAverageRating(product: Product): number {
  if (!product.reviews.length) return 0;
  const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / product.reviews.length) * 10) / 10;
}
