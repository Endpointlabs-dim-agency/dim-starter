import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CtaBandProps {
  id?: string;
  /** "glow": brand color with texture (default) · "photo": over backgroundImage · "dark": inverted band */
  variant?: "glow" | "photo" | "dark";
  title: React.ReactNode;
  subtitle?: string;
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  backgroundImage?: { src: string; alt: string };
}

export function CtaBand({ id, variant, title, subtitle, cta, secondaryCta, backgroundImage }: CtaBandProps) {
  const v = variant ?? (backgroundImage ? "photo" : "glow");
  const photo = v === "photo" && backgroundImage;
  return (
    <section id={id} className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <div
        className={cn(
          "reveal relative isolate overflow-hidden rounded-[calc(var(--radius)*2.5)] px-6 py-16 text-center sm:px-12 sm:py-24",
          photo ? "text-white" : v === "dark" ? "tone-dark" : "tone-primary",
        )}
      >
        {photo ? (
          <>
            <Image src={backgroundImage.src} alt={backgroundImage.alt} fill sizes="100vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-black/55" />
          </>
        ) : (
          <>
            <div aria-hidden className="bg-texture absolute inset-0 -z-10 opacity-30" />
            <div aria-hidden className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-current opacity-[0.08] blur-2xl" />
            <div aria-hidden className="absolute -bottom-32 -right-20 -z-10 h-96 w-96 rounded-full bg-current opacity-[0.08] blur-2xl" />
          </>
        )}
        <div>
          <h2 className="heading mx-auto max-w-3xl text-4xl sm:text-6xl">{title}</h2>
          {subtitle && <p className="mx-auto mt-5 max-w-xl text-lg opacity-85">{subtitle}</p>}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className={cn("h-12 px-8 text-base", photo && "bg-white text-black hover:bg-white/90")}
            >
              <Link href={cta.href}>
                {cta.label}
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-current/40 bg-transparent px-8 text-base text-current hover:bg-current/10 hover:text-current"
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
