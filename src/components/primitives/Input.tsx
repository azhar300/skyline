import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ invalid, className, ...rest }, ref) => {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        'h-12 w-full rounded-sm border bg-white px-4 text-body text-text-dark placeholder:text-text-muted transition-colors duration-150 ease-in-out',
        'focus-visible:outline-none focus-visible:shadow-focus',
        invalid ? 'border-error' : 'border-border focus:border-cyan',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...rest}
    />
  );
});
Input.displayName = 'Input';
