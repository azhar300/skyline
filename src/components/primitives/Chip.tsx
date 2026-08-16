import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  /** Renders as a static label (MOQ chip) instead of an interactive filter control. */
  interactive?: boolean;
}

/**
 * §11 MOQ chip: radius-full, transparent, 1px border, mono muted text.
 * §9.1 / §16: also used as the category filter pill - active state uses
 * cyan-tinted fill + filled/pill state (never color alone, per §16).
 */
export function Chip({ active, interactive = true, className, children, ...rest }: ChipProps) {
  if (!interactive) {
    return (
      <span
        className={cn(
          'inline-flex h-7 items-center whitespace-nowrap rounded-full border border-border px-3 font-mono text-mono text-text-muted',
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'inline-flex h-9 min-h-11 items-center whitespace-nowrap rounded-full border px-4 text-body-sm font-medium transition-colors duration-150 ease-in-out focus-visible:shadow-focus md:min-h-9',
        active
          ? 'border-cyan bg-cyan-tint-10 text-cyan-hover'
          : 'border-border bg-white text-text-muted hover:border-cyan/40 hover:text-text-dark',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
