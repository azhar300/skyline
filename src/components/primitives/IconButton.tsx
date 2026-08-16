import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string; // required - icon-only buttons must have an accessible name
  variant?: 'default' | 'on-dark';
}

/** §16: 44x44px minimum touch target even though the visible icon is smaller. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, variant = 'default', className, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={cn(
          'inline-flex size-11 items-center justify-center rounded-full transition-colors duration-150 ease-in-out focus-visible:shadow-focus',
          variant === 'default'
            ? 'text-primary-navy hover:bg-navy-tint-05'
            : 'text-white hover:bg-white/10',
          className,
        )}
        {...rest}
      >
        {icon}
      </button>
    );
  },
);
IconButton.displayName = 'IconButton';
