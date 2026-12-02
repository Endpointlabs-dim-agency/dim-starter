import { Card, CardContent } from "@/components/ui/card";

export interface FormSectionProps {
  title: string;
  description?: string;
  /** The fields (Label + Input/Select/Textarea pairs). */
  children: React.ReactNode;
  /** Save/cancel buttons, status text… */
  footer?: React.ReactNode;
}

/** Settings-style section: heading column beside a card of fields. The
 *  side-by-side layout follows the space the section HAS (a container
 *  query), not the screen width: inside a narrow sidebar it stacks, so the
 *  fields never get squeezed into a sliver. */
export function FormSection({
  title,
  description,
  children,
  footer,
}: FormSectionProps) {
  return (
    <div className="@container">
      <section className="grid gap-4 py-6 @2xl:grid-cols-[240px_1fr] @2xl:gap-8">
        <div>
          <h2 className="font-medium">{title}</h2>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        <Card className="border-border">
          <CardContent className="space-y-5 p-4 sm:p-6">{children}</CardContent>
          {footer && (
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-4 sm:px-6">
              {footer}
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}
