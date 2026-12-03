import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SectionShell, type SectionTone } from "./section";

export interface ImageTextProps {
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  title: React.ReactNode;
  body: string;
  bullets?: string[];
  cta?: { label: string; href: string };
  /** A provided photo. Without one, a designed panel shows `panelText` instead. */
  image?: { src: string; alt: string };
  /** Large words on the designed panel when there is no photo (a motto, a year, a place). */
  panelText?: string;
  imageSide?: "left" | "right";
}

/** A story row: big photo (or designed panel) beside text. Alternate imageSide down the page. */
export function ImageText({
  id,
  tone,
  eyebrow,
  title,
  body,
  bullets,
  cta,
  image,
  panelText,
  imageSide = "left",
}: ImageTextProps) {
  return (
    <SectionShell id={id} tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className={cn("relative", imageSide === "right" && "lg:order-2")}>
          {image ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius)*2)] shadow-xl shadow-black/10">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-[1.03]" />
            </div>
          ) : (
            <div className="relative flex aspect-[4/3] items-end overflow-hidden rounded-[calc(var(--radius)*2)] bg-primary p-8 text-primary-foreground sm:p-10">
              <div aria-hidden className="bg-texture absolute inset-0 opacity-30" />
              <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/10" />
              <p className="heading relative text-4xl sm:text-5xl">{panelText ?? eyebrow ?? ""}</p>
            </div>
          )}
        </div>
        <div>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          )}
          <h2 className="heading text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{body}</p>
          {bullets && bullets.length > 0 && (
            <ul className="mt-7 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {cta && (
            <Button asChild size="lg" className="mt-9 h-12 px-7">
              <Link href={cta.href}>
                {cta.label}
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
