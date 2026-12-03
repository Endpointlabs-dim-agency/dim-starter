import { SectionIntro, SectionShell, type SectionTone } from "./section";

export interface StepsProps {
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  /** 3-5 steps of how it works: booking, the visit, the result. */
  steps: Array<{ title: string; description: string }>;
}

/** "How it works": numbered steps joined by a line. */
export function Steps({ id, tone, eyebrow, title, subtitle, steps }: StepsProps) {
  return (
    <SectionShell id={id} tone={tone}>
      <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <ol className="relative grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))] md:gap-8">
        <div aria-hidden className="absolute left-7 top-7 hidden h-px w-[calc(100%-3.5rem)] bg-gradient-to-r from-primary via-primary/40 to-transparent md:block" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 md:block">
            <span className="heading relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-xl text-primary-foreground shadow-lg shadow-primary/30 ring-8 ring-background">
              {i + 1}
            </span>
            <div className="md:mt-7">
              <h3 className="heading text-2xl">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
