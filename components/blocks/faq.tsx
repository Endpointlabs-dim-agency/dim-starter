import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/site-json-ld";
import { SectionShell, type SectionTone } from "./section";

export interface FaqProps {
  id?: string;
  /** Band background: alternate tones down the page. */
  tone?: SectionTone;
  title?: React.ReactNode;
  subtitle?: string;
  items: Array<{ question: string; answer: string }>;
}

export function Faq({ id, tone, title = "Frequently asked questions", subtitle, items }: FaqProps) {
  return (
    <SectionShell id={id} tone={tone} width="narrow">
      <h2 className="heading text-4xl sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>}
      <Accordion type="single" collapsible className="mt-8">
        {items.map((f, i) => (
          <AccordionItem key={f.question} value={`item-${i}`}>
            <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
            {/* forceMount: closed answers stay in the server HTML (hidden with
                CSS) so crawlers see them — Radix unmounts closed content by
                default, and FAQPage markup must match on-page text. The class
                lands on AccordionContent's INNER div, so it keys off the
                closed ancestor (in-data-*), not its own data-state. */}
            <AccordionContent forceMount className="leading-relaxed text-muted-foreground in-data-[state=closed]:hidden">
              {f.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {/* FAQPage markup mirrors the visible Q&A exactly (required by search
          guidelines). Helps AI assistants quote answers; Google shows FAQ
          rich results only for government/health sites. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </SectionShell>
  );
}
