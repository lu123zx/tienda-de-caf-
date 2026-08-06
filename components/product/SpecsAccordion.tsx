import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { ProductSpec } from "@/lib/products";

export function SpecsAccordion({ specs, dimensionsCm }: { specs: ProductSpec[]; dimensionsCm: { width: number; depth: number; height: number } }) {
  return (
    <Accordion type="single" collapsible defaultValue="specs">
      <AccordionItem value="specs">
        <AccordionTrigger>Especificaciones técnicas</AccordionTrigger>
        <AccordionContent>
          <dl className="flex flex-col divide-y divide-ink/8">
            <div className="flex items-center justify-between gap-4 py-2 text-sm">
              <dt className="text-smoke">Medidas (ancho × fondo × alto)</dt>
              <dd className="font-mono text-ink">
                {dimensionsCm.width} × {dimensionsCm.depth} × {dimensionsCm.height} cm
              </dd>
            </div>
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between gap-4 py-2 text-sm">
                <dt className="text-smoke">{spec.label}</dt>
                <dd className="text-right text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
