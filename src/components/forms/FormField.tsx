import { useId, cloneElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  /** A single Input/Select/Textarea element - id/aria props are injected automatically. */
  children: ReactElement<{ id?: string; invalid?: boolean; 'aria-describedby'?: string; required?: boolean }>;
  helpText?: ReactNode;
}

/** §10 / §16: label above field, error linked via aria-describedby, icon + text + border (never color alone). */
export function FormField({ label, error, required, children, helpText }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;

  const describedBy = [error && errorId, helpText && helpId].filter(Boolean).join(' ') || undefined;

  const field = isValidElement(children)
    ? cloneElement(children, {
        id,
        invalid: Boolean(error),
        'aria-describedby': describedBy,
        required,
      })
    : children;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-body-sm font-semibold text-text-dark">
        {label}
        {required && <span className="text-error"> *</span>}
      </label>
      {field}
      {helpText && (
        <p id={helpId} className="mt-1.5 text-body-sm text-text-muted">
          {helpText}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-body-sm text-error">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
