import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { SectionShell, type SectionTone } from "./section";

export interface PricingProps {
  id?: string;
  /** Band background: alternate tones down the page. */
  tone?: SectionTone;
  title?: React.ReactNode;
  subtitle?: string;
  tiers: Array<{
    name: string;
    price: string;
    period?: string;
    description?: string;
    features: string[];
    cta: { label: string; href: string };
    highlighted?: boolean;
  }>;
}

export function Pricing({ id, tone, title, subtitle, tiers }: PricingProps) {
  return (
    <SectionShell id={id} tone={tone} width="default">
      {(title || subtitle) && (
        <div className="mb-10 max-w-2xl">
          {title && (
            <h2 className="heading text-4xl sm:text-5xl">{title}</h2>
          )}
          {subtitle && <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
      )}
      <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tiers.map((t) => (
          <Card
            key={t.name}
            className={cn("relative border-border transition duration-300 hover:-translate-y-1 hover:shadow-xl", t.highlighted && "border-2 border-primary shadow-xl shadow-primary/15 lg:-translate-y-3 lg:hover:-translate-y-4")}
          >
            {t.highlighted && (
              <Badge className="absolute -top-2.5 left-6">Most popular</Badge>
            )}
            <CardContent className="flex h-full flex-col p-7">
              <h3 className="heading text-xl">{t.name}</h3>
              <p className="mt-3">
                <span className="heading text-5xl">{t.price}</span>
                {t.period && <span className="text-sm text-muted-foreground"> {t.period}</span>}
              </p>
              {t.description && (
                <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
              )}
              <ul className="mt-5 flex-1 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-7 h-11" variant={t.highlighted ? "default" : "outline"}>
                <Link href={t.cta.href}>{t.cta.label}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
