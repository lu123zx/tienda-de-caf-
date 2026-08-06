// Regiones y comunas de Chile con costo y plazo de despacho.
// Cobertura completa de Región Metropolitana (donde vive el cliente objetivo)
// y las comunas principales del resto de las regiones.

export interface Comuna {
  name: string;
  shippingCost: number; // CLP, antes de aplicar despacho gratis por umbral
  shippingDaysMin: number; // días hábiles
  shippingDaysMax: number;
}

export interface Region {
  code: string;
  name: string;
  comunas: Comuna[];
}

export const REGIONS: Region[] = [
  {
    code: "RM",
    name: "Región Metropolitana",
    comunas: [
      { name: "Santiago", shippingCost: 2990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Providencia", shippingCost: 2990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Las Condes", shippingCost: 2990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Vitacura", shippingCost: 2990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Ñuñoa", shippingCost: 2990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "La Reina", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Macul", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Peñalolén", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "La Florida", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "San Miguel", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "San Joaquín", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Independencia", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Recoleta", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Estación Central", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Quinta Normal", shippingCost: 3490, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Maipú", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Cerrillos", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Quilicura", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Huechuraba", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Conchalí", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "Puente Alto", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "La Cisterna", shippingCost: 3990, shippingDaysMin: 1, shippingDaysMax: 2 },
      { name: "San Bernardo", shippingCost: 4490, shippingDaysMin: 2, shippingDaysMax: 2 },
      { name: "Colina", shippingCost: 4990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Melipilla", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
    ],
  },
  {
    code: "V",
    name: "Valparaíso",
    comunas: [
      { name: "Valparaíso", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Viña del Mar", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Concón", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Quilpué", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "San Antonio", shippingCost: 6990, shippingDaysMin: 2, shippingDaysMax: 4 },
    ],
  },
  {
    code: "VI",
    name: "O'Higgins",
    comunas: [
      { name: "Rancagua", shippingCost: 4990, shippingDaysMin: 1, shippingDaysMax: 3 },
      { name: "Machalí", shippingCost: 5490, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "San Fernando", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
    ],
  },
  {
    code: "VII",
    name: "Maule",
    comunas: [
      { name: "Talca", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Curicó", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 3 },
      { name: "Linares", shippingCost: 6490, shippingDaysMin: 2, shippingDaysMax: 4 },
    ],
  },
  {
    code: "VIII",
    name: "Biobío",
    comunas: [
      { name: "Concepción", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Talcahuano", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Chiguayante", shippingCost: 6490, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Los Ángeles", shippingCost: 6990, shippingDaysMin: 3, shippingDaysMax: 4 },
    ],
  },
  {
    code: "IX",
    name: "La Araucanía",
    comunas: [
      { name: "Temuco", shippingCost: 6990, shippingDaysMin: 3, shippingDaysMax: 4 },
      { name: "Padre Las Casas", shippingCost: 6990, shippingDaysMin: 3, shippingDaysMax: 4 },
      { name: "Villarrica", shippingCost: 7490, shippingDaysMin: 3, shippingDaysMax: 5 },
    ],
  },
  {
    code: "X",
    name: "Los Lagos",
    comunas: [
      { name: "Puerto Montt", shippingCost: 7990, shippingDaysMin: 3, shippingDaysMax: 5 },
      { name: "Osorno", shippingCost: 7490, shippingDaysMin: 3, shippingDaysMax: 5 },
      { name: "Puerto Varas", shippingCost: 7990, shippingDaysMin: 3, shippingDaysMax: 5 },
    ],
  },
  {
    code: "XIV",
    name: "Los Ríos",
    comunas: [
      { name: "Valdivia", shippingCost: 6990, shippingDaysMin: 3, shippingDaysMax: 4 },
      { name: "La Unión", shippingCost: 7490, shippingDaysMin: 3, shippingDaysMax: 5 },
    ],
  },
  {
    code: "IV",
    name: "Coquimbo",
    comunas: [
      { name: "La Serena", shippingCost: 6990, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Coquimbo", shippingCost: 6990, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Ovalle", shippingCost: 7490, shippingDaysMin: 3, shippingDaysMax: 4 },
    ],
  },
  {
    code: "III",
    name: "Atacama",
    comunas: [
      { name: "Copiapó", shippingCost: 7990, shippingDaysMin: 3, shippingDaysMax: 5 },
      { name: "Vallenar", shippingCost: 8490, shippingDaysMin: 3, shippingDaysMax: 5 },
    ],
  },
  {
    code: "II",
    name: "Antofagasta",
    comunas: [
      { name: "Antofagasta", shippingCost: 8990, shippingDaysMin: 3, shippingDaysMax: 5 },
      { name: "Calama", shippingCost: 9490, shippingDaysMin: 4, shippingDaysMax: 6 },
    ],
  },
  {
    code: "I",
    name: "Tarapacá",
    comunas: [
      { name: "Iquique", shippingCost: 8990, shippingDaysMin: 4, shippingDaysMax: 6 },
      { name: "Alto Hospicio", shippingCost: 9490, shippingDaysMin: 4, shippingDaysMax: 6 },
    ],
  },
  {
    code: "XV",
    name: "Arica y Parinacota",
    comunas: [{ name: "Arica", shippingCost: 9990, shippingDaysMin: 4, shippingDaysMax: 6 }],
  },
  {
    code: "XVI",
    name: "Ñuble",
    comunas: [
      { name: "Chillán", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 4 },
      { name: "Chillán Viejo", shippingCost: 5990, shippingDaysMin: 2, shippingDaysMax: 4 },
    ],
  },
  {
    code: "XI",
    name: "Aysén",
    comunas: [{ name: "Coyhaique", shippingCost: 12990, shippingDaysMin: 5, shippingDaysMax: 8 }],
  },
  {
    code: "XII",
    name: "Magallanes",
    comunas: [{ name: "Punta Arenas", shippingCost: 12990, shippingDaysMin: 5, shippingDaysMax: 7 }],
  },
];

export function findComuna(regionCode: string, comunaName: string): Comuna | undefined {
  const region = REGIONS.find((r) => r.code === regionCode);
  return region?.comunas.find((c) => c.name === comunaName);
}

export function getRegion(regionCode: string): Region | undefined {
  return REGIONS.find((r) => r.code === regionCode);
}
