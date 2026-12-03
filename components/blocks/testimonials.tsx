import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SectionShell, type SectionTone } from "./section";

export interface TestimonialsProps {
  id?: string;
  /** Band background: alternate tones down the page. */
  tone?: SectionTone;
  title?: React.ReactNode;
  items: Array<{ quote: string; name: string; role?: string }>;
}

export function Testimonials({ id, tone, title, items }: TestimonialsProps) {
  return (
    <SectionShell id={id} tone={tone} width="default">
      {title && (
        <h2 className="heading text-4xl sm:text-5xl">{title}</h2>
      )}
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <Card key={t.name + t.quote.slice(0, 16)} className="border-border transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <CardContent className="flex h-full flex-col p-7">
              <span aria-hidden className="heading -mb-4 text-6xl leading-none text-primary">&ldquo;</span>
              <p className="flex-1 text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-sm text-primary">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  {t.role && <p className="text-xs text-muted-foreground">{t.role}</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
