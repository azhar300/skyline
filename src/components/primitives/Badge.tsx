import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'category' | 'oem' | 'credential';

const variantClasses: Record<BadgeVariant, string> = {
  category: 'rounded-xs bg-blue-tint-10 text-blue font-mono text-[11px] uppercase tracking-wide px-2',
  oem: 'rounded-full bg-cyan/10 text-cyan-hover text-body-sm font-semibold px-3',
  credential: 'rounded-xs bg-gold-tint-15 text-text-dark border border-gold text-body-sm px-2',
};

interface BadgeProps {
  variant?: BadgeVariant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** §11: fixed height 24-28px, never wraps - truncate with ellipsis instead of growing. */
export function Badge({ variant = 'category', icon, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 max-w-full items-center gap-1 whitespace-nowrap',
        variantClasses[variant],
        className,
      )}
    >
      {icon}
      <span className="truncate">{children}</span>
    </span>
  );
}
