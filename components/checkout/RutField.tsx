"use client";

import { Input } from "@/components/ui/input";
import { formatRut } from "@/lib/rut";

export function RutField({
  value,
  onChange,
  onBlur,
  id,
  "aria-invalid": ariaInvalid,
}: {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  id: string;
  "aria-invalid"?: boolean;
}) {
  return (
    <Input
      id={id}
      inputMode="text"
      placeholder="12.345.678-9"
      autoComplete="off"
      value={value}
      aria-invalid={ariaInvalid}
      onChange={(e) => onChange(e.target.value)}
      onBlur={() => {
        if (value.trim()) onChange(formatRut(value));
        onBlur?.();
      }}
    />
  );
}
