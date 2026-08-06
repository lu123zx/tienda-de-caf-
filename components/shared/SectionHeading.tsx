import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", as = "h2", className }: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-olive">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper" />
          {eyebrow}
        </span>
      )}
      <Heading className="font-display text-display-md font-bold text-ink text-balance">{title}</Heading>
      {description && <p className={cn("max-w-2xl text-body text-smoke", align === "center" && "mx-auto")}>{description}</p>}
    </div>
  );
}
