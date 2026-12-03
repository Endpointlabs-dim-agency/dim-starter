import { cn } from "@/lib/utils";
import { SectionShell, type SectionTone } from "./section";

export interface StatsBandProps {
  id?: string;
  tone?: SectionTone;
  /** ONLY facts the owner stated (years in business, service area, hours). Never invented counts. */
  items: Array<{ value: string; label: string }>;
}

/** Big numbers in a row. */
export function StatsBand({ id, tone = "dark", items }: StatsBandProps) {
  return (
    <SectionShell id={id} tone={tone} innerClassName="sm:py-16">
      <dl className={cn("grid gap-8 sm:grid-cols-2", items.length >= 3 && "lg:grid-cols-3", items.length >= 4 && "lg:grid-cols-4")}>
        {items.map((s) => (
          <div key={s.label} className="border-l-2 border-primary pl-6">
            <dt className="sr-only">{s.label}</dt>
            <dd className="heading text-5xl sm:text-6xl">{s.value}</dd>
            <dd className="mt-2 text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  );
}
