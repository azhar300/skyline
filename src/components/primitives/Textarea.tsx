import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

/** §10: 4 rows default, autogrow left to the consumer via `rows`/CSS field-sizing if desired. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ invalid, className, rows = 4, ...rest }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={invalid || undefined}
        className={cn(
          'w-full rounded-sm border bg-white px-4 py-3 text-body text-text-dark placeholder:text-text-muted transition-colors duration-150 ease-in-out',
          'focus-visible:outline-none focus-visible:shadow-focus',
          invalid ? 'border-error' : 'border-border focus:border-cyan',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...rest}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
