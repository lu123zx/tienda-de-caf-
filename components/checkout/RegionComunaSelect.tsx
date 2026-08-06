"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { REGIONS } from "@/lib/chile-locations";

export function RegionSelect({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id}>
        <SelectValue placeholder="Selecciona tu región" />
      </SelectTrigger>
      <SelectContent>
        {REGIONS.map((r) => (
          <SelectItem key={r.code} value={r.code}>
            {r.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ComunaSelect({
  value,
  onChange,
  regionCode,
  id,
}: {
  value: string;
  onChange: (v: string) => void;
  regionCode: string;
  id: string;
}) {
  const region = REGIONS.find((r) => r.code === regionCode);

  return (
    <Select value={value} onValueChange={onChange} disabled={!region}>
      <SelectTrigger id={id}>
        <SelectValue placeholder={region ? "Selecciona tu comuna" : "Elige una región primero"} />
      </SelectTrigger>
      <SelectContent>
        {region?.comunas.map((c) => (
          <SelectItem key={c.name} value={c.name}>
            {c.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
