import { cn } from "@/lib/utils";
import { SectionIntro, SectionShell, type SectionTone } from "./section";

export interface FeatureGridProps {
  id?: string;
  /**
   * Layout:
   * - "cards": equal cards with icons (default)
   * - "bento": mixed-size tiles, the FIRST feature is the large tinted tile
   * - "numbered": big 01 / 02 / 03 numerals, no boxes (editorial feel)
   * - "list": two-column rows split by rules, icon on the left
   */
  variant?: "cards" | "bento" | "numbered" | "list";
  tone?: SectionTone;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  features: Array<{ icon?: React.ReactNode; title: string; description: string }>;
  columns?: 2 | 3 | 4;
}

export function FeatureGrid({
  id,
  variant = "cards",
  tone,
  eyebrow,
  title,
  subtitle,
  features,
  columns = 3,
}: FeatureGridProps) {
  return (
    <SectionShell id={id} tone={tone}>
      <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} />
      {variant === "bento" ? (
        <Bento features={features} />
      ) : variant === "numbered" ? (
        <ol className={cn("grid gap-x-10 gap-y-12 sm:grid-cols-2", columns >= 3 && "lg:grid-cols-3")}>
          {features.map((f, i) => (
            <li key={f.title} className="border-t border-border pt-6">
              <span className="heading block text-5xl text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="heading mt-5 text-2xl">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.description}</p>
            </li>
          ))}
        </ol>
      ) : variant === "list" ? (
        <ul className="grid gap-x-12 md:grid-cols-2">
          {features.map((f) => (
            <li key={f.title} className="flex gap-5 border-b border-border py-7">
              {f.icon && (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:h-5 [&_svg]:w-5">
                  {f.icon}
                </div>
              )}
              <div>
                <h3 className="heading text-xl">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div
          className={cn(
            "grid gap-5 sm:grid-cols-2",
            columns === 3 && "lg:grid-cols-3",
            columns === 4 && "lg:grid-cols-4",
          )}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-[calc(var(--radius)*1.5)] border border-border bg-card p-7 text-card-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              {f.icon && (
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius)] bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground [&_svg]:h-5 [&_svg]:w-5">
                  {f.icon}
                </div>
              )}
              <h3 className="heading text-xl">{f.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      )}
    </SectionShell>
  );
}

function Bento({ features }: { features: FeatureGridProps["features"] }) {
  return (
    <div className="grid auto-rows-[minmax(13rem,auto)] gap-4 md:grid-cols-3">
      {features.map((f, i) => {
        const lead = i === 0;
        // Lead tile + two beside it fill the first two rows; the rest run
        // three across. The last tile stretches so no row has a gap.
        const n = features.length;
        const rest = Math.max(0, n - 3);
        const left = rest % 3;
        const last = i === n - 1 && i >= 3;
        const wide = last && left === 2 ? "md:col-span-2" : last && left === 1 ? "md:col-span-3" : "";
        return (
          <div
            key={f.title}
            className={cn(
              "group relative flex flex-col justify-end overflow-hidden rounded-[calc(var(--radius)*1.5)] border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl",
              lead
                ? cn("border-transparent bg-primary text-primary-foreground md:col-span-2 md:p-10", n >= 3 && "md:row-span-2")
                : "border-border bg-card text-card-foreground",
              wide,
            )}
          >
            {lead && (
              <>
                <div aria-hidden className="bg-texture absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                {f.icon && (
                  <div aria-hidden className="absolute -right-10 -top-10 text-primary-foreground opacity-[0.12] [&_svg]:h-72 [&_svg]:w-72 [&_svg]:stroke-[1.25]">
                    {f.icon}
                  </div>
                )}
              </>
            )}
            {f.icon && (
              <div
                className={cn(
                  "relative mb-auto inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius)] [&_svg]:h-5 [&_svg]:w-5",
                  lead ? "bg-primary-foreground/15 text-primary-foreground" : "bg-primary/10 text-primary",
                )}
              >
                {f.icon}
              </div>
            )}
            <h3 className={cn("heading relative mt-8", lead ? "text-3xl sm:text-4xl" : "text-xl")}>{f.title}</h3>
            <p
              className={cn(
                "relative mt-2.5 leading-relaxed",
                lead ? "max-w-md text-lg text-primary-foreground/85" : "text-muted-foreground",
              )}
            >
              {f.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
