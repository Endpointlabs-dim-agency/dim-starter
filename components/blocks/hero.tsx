import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HeroProps {
  /**
   * Layout. Pick the one the style direction names:
   * - "photo": full-bleed photo behind the headline (needs backgroundImage)
   * - "split": headline on one side, a large framed photo on the other (needs image)
   * - "statement": no photo, oversized headline on the theme's glow + texture
   * - "default": plain headline, optional media beside it
   * Omitted: "photo" when backgroundImage is set, "split" when image is set,
   * else "default".
   */
  variant?: "photo" | "split" | "statement" | "default";
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  align?: "left" | "center";
  /** Optional visual (card, stat panel…) shown beside the copy ("default" only). */
  media?: React.ReactNode;
  stats?: Array<{ value: string; label: string }>;
  /** "photo" variant: the photo behind the copy. Overlay + white text are added. */
  backgroundImage?: { src: string; alt: string };
  /** "split" variant: the large photo beside the copy. */
  image?: { src: string; alt: string };
  /** "statement" variant: short words (services, places) scrolling under the headline. */
  ticker?: string[];
}

export function Hero(props: HeroProps) {
  const variant =
    props.variant ??
    (props.backgroundImage ? "photo" : props.image ? "split" : "default");
  if (variant === "photo" && props.backgroundImage) return <PhotoHero {...props} />;
  if (variant === "split" && props.image) return <SplitHero {...props} image={props.image} />;
  if (variant === "statement") return <StatementHero {...props} />;
  return <DefaultHero {...props} />;
}

function Ctas({
  primaryCta,
  secondaryCta,
  centered,
  onPhoto,
}: Pick<HeroProps, "primaryCta" | "secondaryCta"> & { centered?: boolean; onPhoto?: boolean }) {
  if (!primaryCta && !secondaryCta) return null;
  return (
    <div className={cn("mt-9 flex flex-wrap items-center gap-3", centered && "justify-center")}>
      {primaryCta && (
        <Button asChild size="lg" className="h-12 px-7 text-base shadow-lg shadow-primary/25">
          <Link href={primaryCta.href}>
            {primaryCta.label}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      )}
      {secondaryCta && (
        <Button
          asChild
          size="lg"
          variant="outline"
          className={cn(
            "h-12 px-7 text-base",
            onPhoto && "border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white",
          )}
        >
          <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
        </Button>
      )}
    </div>
  );
}

function Stats({
  stats,
  centered,
  onPhoto,
}: Pick<HeroProps, "stats"> & { centered?: boolean; onPhoto?: boolean }) {
  if (!stats || stats.length === 0) return null;
  return (
    <dl className={cn("mt-12 flex flex-wrap gap-x-12 gap-y-6", centered && "justify-center")}>
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className={cn("heading text-3xl", onPhoto && "text-white")}>{s.value}</dd>
          <dd className={cn("mt-1 text-sm", onPhoto ? "text-white/75" : "text-muted-foreground")}>
            {s.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Eyebrow({ badge, onPhoto }: { badge?: string; onPhoto?: boolean }) {
  if (!badge) return null;
  return (
    <Badge
      variant="secondary"
      className={cn(
        "mb-6 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        onPhoto && "border-white/30 bg-white/15 text-white backdrop-blur-sm",
      )}
    >
      {badge}
    </Badge>
  );
}

function DefaultHero({ badge, title, subtitle, primaryCta, secondaryCta, align = "left", media, stats }: HeroProps) {
  const centered = align === "center" && !media;
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="bg-glow absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div
          className={cn(
            media && "grid items-center gap-12 lg:grid-cols-2",
            centered && "mx-auto max-w-3xl text-center",
          )}
        >
          <div>
            <Eyebrow badge={badge} />
            <h1 className="heading text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
            {subtitle && (
              <p className={cn("mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl", centered && "mx-auto")}>
                {subtitle}
              </p>
            )}
            <Ctas primaryCta={primaryCta} secondaryCta={secondaryCta} centered={centered} />
            <Stats stats={stats} centered={centered} />
          </div>
          {media && <div className="min-w-0">{media}</div>}
        </div>
      </div>
    </section>
  );
}

function StatementHero({ badge, title, subtitle, primaryCta, secondaryCta, align = "left", stats, ticker }: HeroProps) {
  const centered = align === "center";
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden className="bg-texture absolute inset-0 -z-20 [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]" />
      <div aria-hidden className="bg-glow absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pb-28 sm:pt-32">
        <div className={cn("max-w-5xl", centered && "mx-auto text-center")}>
          <Eyebrow badge={badge} />
          <h1 className="heading text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[6.5rem]">{title}</h1>
          {subtitle && (
            <p className={cn("mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl", centered && "mx-auto")}>
              {subtitle}
            </p>
          )}
          <Ctas primaryCta={primaryCta} secondaryCta={secondaryCta} centered={centered} />
          <Stats stats={stats} centered={centered} />
        </div>
      </div>
      {ticker && ticker.length > 0 && <TickerRow items={ticker} />}
    </section>
  );
}

function TickerRow({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-t border-border bg-background/60 py-5 backdrop-blur">
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="heading flex items-center gap-10 whitespace-nowrap text-xl text-muted-foreground sm:text-2xl">
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SplitHero({ badge, title, subtitle, primaryCta, secondaryCta, stats, image }: HeroProps & { image: { src: string; alt: string } }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="bg-glow absolute inset-0 -z-10 opacity-80" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <Eyebrow badge={badge} />
          <h1 className="heading text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{subtitle}</p>
          )}
          <Ctas primaryCta={primaryCta} secondaryCta={secondaryCta} />
          <Stats stats={stats} />
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-[calc(var(--radius)*2)] bg-primary/15 sm:-bottom-6 sm:-right-6" />
          <div aria-hidden className="bg-texture absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full opacity-80" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius)*2)] shadow-2xl shadow-black/20 sm:aspect-[5/6]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoHero({ badge, title, subtitle, primaryCta, secondaryCta, align = "left", stats, backgroundImage }: HeroProps) {
  const centered = align === "center";
  // isolate: the photo and overlay sit at negative z-index, which would
  // otherwise paint behind the page background and vanish.
  return (
    <section data-hero="photo" className="relative isolate flex min-h-[86svh] items-end overflow-hidden">
      <Image
        src={backgroundImage!.src}
        alt={backgroundImage!.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          centered
            ? "bg-gradient-to-b from-black/45 via-black/35 to-black/70"
            : "bg-gradient-to-t from-black/80 via-black/40 to-black/10 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/40 lg:to-black/5",
        )}
      />
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24">
        <div className={cn(centered ? "mx-auto max-w-4xl text-center" : "max-w-3xl")}>
          <Eyebrow badge={badge} onPhoto />
          <h1 className="heading text-5xl text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p className={cn("mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl", centered && "mx-auto")}>
              {subtitle}
            </p>
          )}
          <Ctas primaryCta={primaryCta} secondaryCta={secondaryCta} centered={centered} onPhoto />
          <Stats stats={stats} centered={centered} onPhoto />
        </div>
      </div>
    </section>
  );
}
