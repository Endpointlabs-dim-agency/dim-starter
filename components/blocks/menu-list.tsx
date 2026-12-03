import { cn } from "@/lib/utils";
import { SectionIntro, SectionShell, type SectionTone } from "./section";

export interface MenuListProps {
  id?: string;
  /** Band background: alternate tones down the page. */
  tone?: SectionTone;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  sections: Array<{
    title: string;
    /** One line under the group title (who it is for, what is included). */
    note?: string;
    /** tag: a 1-3 word label ("New", "Popular"). Put longer notes in description. */
    items: Array<{ name: string; description?: string; price?: string; tag?: string }>;
  }>;
}

/**
 * Price/menu/service lists: restaurant menus, salon services, class
 * schedules. Each group is its own card; groups sit two across on wide
 * screens, so long lists never read like a document.
 */
export function MenuList({ id, tone, eyebrow, title, subtitle, sections }: MenuListProps) {
  const many = sections.length > 1;
  return (
    <SectionShell id={id} tone={tone} width={many ? "default" : "narrow"}>
      <SectionIntro eyebrow={eyebrow} title={title} subtitle={subtitle} align="center" />
      <div className={cn("grid gap-6", many && "lg:grid-cols-2")}>
        {sections.map((s, i) => (
          <div
            key={s.title}
            className={cn(
              "rounded-[calc(var(--radius)*1.5)] border border-border bg-card p-6 text-card-foreground sm:p-8",
              // Odd count: the last group spans both columns, no lone card.
              many && sections.length % 2 === 1 && i === sections.length - 1 && "lg:col-span-2",
            )}
          >
            <div className="mb-6 border-b-2 border-primary pb-4">
              <h3 className="heading text-2xl sm:text-3xl">{s.title}</h3>
              {s.note && <p className="mt-1.5 text-sm text-muted-foreground">{s.note}</p>}
            </div>
            <ul className="space-y-5">
              {s.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-3">
                  <div className="min-w-0 flex-1 break-words sm:flex-initial">
                    <p className="font-semibold">
                      {item.name}
                      {item.tag && item.tag.length <= 24 && (
                        <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-primary px-2 py-0.5 align-middle text-[0.7rem] font-semibold uppercase tracking-wide text-primary-foreground">
                          {item.tag}
                        </span>
                      )}
                    </p>
                    {item.tag && item.tag.length > 24 && (
                      <p className="mt-1 text-sm font-medium text-primary">{item.tag}</p>
                    )}
                    {item.description && (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    )}
                  </div>
                  {item.price && (
                    <>
                      <span className="mx-1 hidden flex-1 translate-y-[-0.2rem] border-b border-dotted border-muted-foreground/40 sm:block" />
                      <span className="heading max-w-[45%] text-right text-lg tabular-nums text-primary sm:max-w-none sm:whitespace-nowrap">{item.price}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
