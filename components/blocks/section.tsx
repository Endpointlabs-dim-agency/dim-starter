import { cn } from "@/lib/utils";

/**
 * Section tone = the band's background. Alternate tones down a page so
 * sections never blur together:
 * - "default": the page background
 * - "muted": a soft tinted surface
 * - "texture": the page background with the theme's dots/grid/grain pattern
 * - "primary": a bold band in the brand color (every token inside re-maps)
 * - "dark": an inverted band (dark on light themes, light on dark themes)
 */
export type SectionTone = "default" | "muted" | "texture" | "primary" | "dark";

const TONE_CLASS: Record<SectionTone, string> = {
  default: "",
  muted: "tone-muted",
  texture: "bg-texture",
  primary: "tone-primary",
  dark: "tone-dark",
};

const WIDTH_CLASS = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

/** Full-width toned band + centered container. Used by every marketing block. */
export function SectionShell({
  id,
  tone = "default",
  width = "default",
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  width?: keyof typeof WIDTH_CLASS;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative w-full min-w-0", TONE_CLASS[tone], className)}>
      <div
        className={cn(
          "reveal mx-auto w-full px-4 py-16 sm:px-6 sm:py-24",
          WIDTH_CLASS[width],
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Eyebrow + heading + subtitle, in the theme's heading voice. */
export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  if (!eyebrow && !title && !subtitle) return null;
  return (
    <div
      className={cn(
        "mb-12 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
      )}
      {title && <h2 className="heading text-4xl sm:text-5xl">{title}</h2>}
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}

export interface SectionProps {
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  width?: "narrow" | "default" | "wide";
  children?: React.ReactNode;
}

/**
 * Wrapper for any CUSTOM section, so hand-written content still gets the
 * theme's spacing, heading voice, tone band and scroll reveal.
 */
export function Section({
  id,
  tone,
  eyebrow,
  title,
  subtitle,
  align,
  width,
  children,
}: SectionProps) {
  return (
    <SectionShell id={id} tone={tone} width={width}>
      <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} align={align} />
      {children}
    </SectionShell>
  );
}
