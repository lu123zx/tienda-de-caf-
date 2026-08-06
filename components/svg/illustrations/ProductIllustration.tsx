import type { IllustrationKey } from "@/lib/products";

export interface ProductIllustrationProps {
  illustration: IllustrationKey;
  accent: string;
  className?: string;
}

/**
 * Ilustraciones geométricas a medida por familia de producto.
 * Sin fotografía externa: formas simples en SVG inline usando la paleta de marca.
 * `accent` tiñe el cuerpo principal; el resto usa tinta/porcelana/humo fijos.
 */
export function ProductIllustration({ illustration, accent, className }: ProductIllustrationProps) {
  const Shape = SHAPES[illustration] ?? SHAPES["jarra-medidora"];
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="200" height="200" fill="#F7F6F3" />
      <Shape accent={accent} />
    </svg>
  );
}

type ShapeProps = { accent: string };

function CafeteraGoteo({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="55" y="40" width="90" height="14" rx="2" fill="#14110F" />
      <path d="M70 54 L130 54 L122 120 Q100 132 78 120 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="50" y="128" width="100" height="12" rx="2" fill="#14110F" />
      <rect x="62" y="140" width="76" height="42" rx="3" fill="none" stroke="#14110F" strokeWidth="2" />
      <path d="M70 146 L130 146 L124 176 Q100 184 76 176 Z" fill="#F7F6F3" stroke="#6E6A64" strokeWidth="1.5" />
      <circle cx="140" cy="160" r="4" fill={accent} />
    </g>
  );
}

function CafeteraCapsula({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="55" y="55" width="70" height="95" rx="4" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="66" y="68" width="48" height="10" rx="2" fill="#14110F" opacity="0.85" />
      <rect x="120" y="80" width="34" height="16" rx="3" fill="#14110F" />
      <rect x="70" y="120" width="40" height="26" rx="2" fill="#F7F6F3" stroke="#6E6A64" strokeWidth="1.5" />
      <rect x="82" y="150" width="16" height="14" fill="#6E6A64" />
      <circle cx="90" cy="94" r="5" fill="#F7F6F3" />
    </g>
  );
}

function CafeteraItaliana({ accent }: ShapeProps) {
  return (
    <g>
      <path d="M75 150 L125 150 L118 175 L82 175 Z" fill="#6E6A64" />
      <path d="M65 95 L135 95 L118 150 L82 150 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <path d="M78 60 L122 60 L135 95 L65 95 Z" fill="#F7F6F3" stroke="#14110F" strokeWidth="2" />
      <rect x="92" y="40" width="16" height="22" rx="3" fill="#14110F" />
      <path d="M135 105 L156 100 L156 112 L135 116 Z" fill="#14110F" />
    </g>
  );
}

function CafeteraEspresso({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="48" y="55" width="104" height="80" rx="4" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="60" y="66" width="80" height="18" rx="2" fill="#14110F" opacity="0.85" />
      <rect x="88" y="95" width="24" height="30" fill="#F7F6F3" stroke="#6E6A64" strokeWidth="1.5" />
      <path d="M150 75 L166 75 L166 60 L172 60" fill="none" stroke="#14110F" strokeWidth="3" strokeLinecap="round" />
      <rect x="70" y="135" width="60" height="14" rx="2" fill="#6E6A64" />
      <circle cx="60" cy="75" r="3.5" fill="#F7F6F3" />
    </g>
  );
}

function Sandwichera({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="40" y="95" width="120" height="20" rx="4" fill="#14110F" />
      <path d="M45 95 Q40 60 90 58 L150 58 Q158 60 155 95 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="60" y="72" width="80" height="8" rx="2" fill="#F7F6F3" opacity="0.7" />
      <rect x="60" y="86" width="80" height="8" rx="2" fill="#F7F6F3" opacity="0.7" />
      <circle cx="145" cy="66" r="4" fill="#F7F6F3" />
    </g>
  );
}

function CalientaDesayuno({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="35" y="80" width="130" height="60" rx="6" fill={accent} stroke="#14110F" strokeWidth="2" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={50 + col * 20}
            y={95 + row * 11}
            width="12"
            height="7"
            rx="2"
            fill="#F7F6F3"
            opacity="0.65"
          />
        ))
      )}
      <rect x="70" y="65" width="60" height="12" rx="3" fill="#14110F" />
    </g>
  );
}

function Tostador({ accent }: ShapeProps) {
  return (
    <g>
      <path d="M45 90 L45 150 Q45 156 51 156 L149 156 Q155 156 155 150 L155 90 Q155 70 130 65 L70 65 Q45 70 45 90 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="65" y="78" width="26" height="46" rx="3" fill="#14110F" opacity="0.8" />
      <rect x="109" y="78" width="26" height="46" rx="3" fill="#14110F" opacity="0.8" />
      <rect x="60" y="145" width="80" height="6" rx="2" fill="#F7F6F3" />
      <circle cx="140" cy="140" r="4" fill="#F7F6F3" />
    </g>
  );
}

function VasoTermico({ accent }: ShapeProps) {
  return (
    <g>
      <path d="M75 65 L125 65 L120 165 Q100 175 80 165 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="70" y="52" width="60" height="16" rx="4" fill="#14110F" />
      <rect x="88" y="40" width="24" height="14" rx="4" fill="#14110F" />
      <rect x="80" y="90" width="40" height="6" rx="2" fill="#F7F6F3" opacity="0.6" />
    </g>
  );
}

function Termo({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="80" y="35" width="40" height="20" rx="4" fill="#14110F" />
      <path d="M72 55 L128 55 L122 168 Q100 178 78 168 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="78" y="95" width="44" height="7" rx="2" fill="#F7F6F3" opacity="0.55" />
      <rect x="78" y="112" width="44" height="7" rx="2" fill="#F7F6F3" opacity="0.35" />
    </g>
  );
}

function Filtros({ accent }: ShapeProps) {
  return (
    <g>
      <path d="M60 60 L140 60 L100 150 Z" fill="none" stroke="#6E6A64" strokeWidth="2" />
      <path d="M68 68 L132 68 L100 140 Z" fill="none" stroke="#6E6A64" strokeWidth="2" />
      <path d="M76 76 L124 76 L100 130 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="70" y="150" width="60" height="10" rx="2" fill="#14110F" />
    </g>
  );
}

function CapsulasReutilizables({ accent }: ShapeProps) {
  return (
    <g>
      <ellipse cx="78" cy="110" rx="28" ry="34" fill={accent} stroke="#14110F" strokeWidth="2" />
      <ellipse cx="130" cy="100" rx="24" ry="30" fill="#F7F6F3" stroke="#14110F" strokeWidth="2" />
      <circle cx="78" cy="98" r="6" fill="#F7F6F3" />
      <circle cx="130" cy="90" r="5" fill={accent} />
    </g>
  );
}

function JarraMedidora({ accent }: ShapeProps) {
  return (
    <g>
      <path d="M70 55 L135 55 L128 150 Q100 160 76 150 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <path d="M132 70 L155 62 L152 80 L130 92 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <rect x="82" y="80" width="38" height="4" fill="#F7F6F3" opacity="0.7" />
      <rect x="82" y="95" width="38" height="4" fill="#F7F6F3" opacity="0.55" />
      <rect x="82" y="110" width="38" height="4" fill="#F7F6F3" opacity="0.4" />
    </g>
  );
}

function Bundle({ accent }: ShapeProps) {
  return (
    <g>
      <rect x="35" y="110" width="55" height="45" rx="4" fill="#4A5240" stroke="#14110F" strokeWidth="2" />
      <path d="M100 60 L145 60 L138 115 Q122 124 106 115 Z" fill={accent} stroke="#14110F" strokeWidth="2" />
      <path d="M100 45 L145 45 L145 60 L100 60 Z" fill="#14110F" />
      <rect x="35" y="150" width="130" height="10" rx="2" fill="#14110F" opacity="0.15" />
      <circle cx="150" cy="140" r="16" fill="#B07A4C" stroke="#14110F" strokeWidth="2" />
    </g>
  );
}

const SHAPES: Record<IllustrationKey, (props: ShapeProps) => React.JSX.Element> = {
  "cafetera-goteo": CafeteraGoteo,
  "cafetera-capsula": CafeteraCapsula,
  "cafetera-italiana": CafeteraItaliana,
  "cafetera-espresso": CafeteraEspresso,
  sandwichera: Sandwichera,
  "calienta-desayuno": CalientaDesayuno,
  tostador: Tostador,
  "vaso-termico": VasoTermico,
  termo: Termo,
  filtros: Filtros,
  "capsulas-reutilizables": CapsulasReutilizables,
  "jarra-medidora": JarraMedidora,
  bundle: Bundle,
};
