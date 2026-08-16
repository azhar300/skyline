import { cn } from '@/lib/utils';
import { CutLineDivider } from '@/components/motion/CutLineDivider';

interface EyebrowProps {
  children: string;
  onDark?: boolean;
  className?: string;
}

/** §2.3: every text-eyebrow label precedes an h2 and pairs with a cut-line tick segment. */
export function Eyebrow({ children, onDark = false, className }: EyebrowProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <CutLineDivider variant="segment" onDark={onDark} />
      <span
        className={cn(
          'text-eyebrow uppercase',
          onDark ? 'text-teal' : 'text-cyan',
        )}
      >
        {children}
      </span>
    </div>
  );
}
