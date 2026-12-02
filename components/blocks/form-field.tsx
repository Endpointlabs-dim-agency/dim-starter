import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FormGridProps {
  /** 2 puts fields side by side from tablet width up; phones always get 1. */
  columns?: 1 | 2;
  children: React.ReactNode;
  className?: string;
}

/** Lays out FormField items with roomy, consistent spacing on every screen. */
export function FormGrid({ columns = 1, children, className }: FormGridProps) {
  return (
    <div className={cn("grid gap-x-6 gap-y-5", columns === 2 && "sm:grid-cols-2", className)}>
      {children}
    </div>
  );
}

export interface FormFieldProps {
  label: string;
  /** The id of the control inside, so tapping the label focuses it. */
  htmlFor: string;
  hint?: string;
  error?: string | null;
  required?: boolean;
  /** Spans both columns of a 2-column FormGrid (notes, addresses…). */
  full?: boolean;
  /** One control: Input, Textarea, Select, Switch… from components/ui. */
  children: React.ReactNode;
}

/** Label + control + hint + error, spaced for touch. Use for every form field. */
export function FormField({ label, htmlFor, hint, error, required, full, children }: FormFieldProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", full && "sm:col-span-2")}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-destructive" aria-hidden="true">*</span>}
      </Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
