"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/lib/constants";

export function PaymentMethodRadioGroup({ value, onChange }: { value: string; onChange: (v: PaymentMethodId) => void }) {
  return (
    <RadioGroup value={value} onValueChange={(v) => onChange(v as PaymentMethodId)} aria-label="Medio de pago">
      {PAYMENT_METHODS.map((method) => (
        <div
          key={method.id}
          className="flex items-start gap-3 rounded border border-ink/15 p-3.5 has-[[data-state=checked]]:border-olive has-[[data-state=checked]]:bg-olive/5"
        >
          <RadioGroupItem value={method.id} id={`pago-${method.id}`} className="mt-0.5" />
          <Label htmlFor={`pago-${method.id}`} className="flex flex-1 flex-col gap-0.5 font-normal">
            <span className="text-sm font-medium text-ink">{method.label}</span>
            <span className="text-xs text-smoke">{method.description}</span>
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
