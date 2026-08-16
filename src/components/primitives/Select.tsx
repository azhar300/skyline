import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
}

/**
 * Native <select>, styled to match Input. Native selects already support
 * type-to-jump, which covers basic "searchable" behavior for a long list
 * like Country (DESIGN.md §10) without a bespoke combobox. If the client
 * wants full autocomplete-style filtering later, that's an enhancement on
 * top of this, not a foundation-phase requirement.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ invalid, className, children, ...rest }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={invalid || undefined}
          className={cn(
            'h-12 w-full appearance-none rounded-sm border bg-white px-4 pr-10 text-body text-text-dark transition-colors duration-150 ease-in-out',
            'focus-visible:outline-none focus-visible:shadow-focus',
            invalid ? 'border-error' : 'border-border focus:border-cyan',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        />
      </div>
    );
  },
);
Select.displayName = 'Select';
