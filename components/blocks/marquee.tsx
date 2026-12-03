import { cn } from "@/lib/utils";

export interface MarqueeProps {
  /** Short words: services, specialties, neighborhoods, values. 4-10 items. */
  items: string[];
  tone?: "primary" | "dark" | "default";
}

/** A slow scrolling band of words between sections. Adds motion and color. */
export function Marquee({ items, tone = "primary" }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden py-6",
        tone === "primary" && "tone-primary",
        tone === "dark" && "tone-dark",
        tone === "default" && "border-y border-border",
      )}
    >
      <div className="flex w-max animate-marquee gap-12 motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="heading flex items-center gap-12 whitespace-nowrap text-2xl sm:text-4xl">
            {t}
            <span className="text-xl opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
