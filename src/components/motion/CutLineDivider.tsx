import { cn } from '@/lib/utils';

interface CutLineDividerProps {
  /** 'section': full-width rule with 3-5 ticks, used sparingly (3-5x per page).
   *  'segment': short ~24px tick used to the left of a text-eyebrow label. */
  variant?: 'section' | 'segment';
  onDark?: boolean;
  /** §9.2: the one place gold ticks are correct - the footer's single divider. */
  gold?: boolean;
  className?: string;
}

// Irregular "grading" tick positions (%) - deliberately uneven, not a repeating grid.
const TICK_POSITIONS = [8, 22, 47, 68, 91];

/**
 * §17: the one signature device, drawn from pattern-cutting/grading rulers.
 * Used at most 3-5 times per page for the 'section' variant - it's
 * punctuation, never a repeating texture. Never place inside body
 * paragraphs or on every card border.
 */
export function CutLineDivider({ variant = 'section', onDark = false, gold = false, className }: CutLineDividerProps) {
  const lineColor = onDark ? 'bg-border-dark' : 'bg-border';
  const tickColor = gold ? 'bg-gold' : 'bg-cyan';

  if (variant === 'segment') {
    return (
      <span className={cn('relative inline-block h-px w-6 align-middle', lineColor, className)} aria-hidden="true">
        <span className={cn('absolute -top-[3px] left-1 h-1 w-0.5', tickColor)} />
        <span className={cn('absolute -top-[3px] left-4 h-1 w-0.5', tickColor)} />
      </span>
    );
  }

  return (
    <div className={cn('relative h-px w-full', lineColor, className)} aria-hidden="true">
      {TICK_POSITIONS.map((pos) => (
        <span
          key={pos}
          className={cn('absolute -top-[3px] h-1 w-0.5', tickColor)}
          style={{ left: `${pos}%` }}
        />
      ))}
    </div>
  );
}
