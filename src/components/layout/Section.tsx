import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

export type SectionBackground = 'white' | 'soft' | 'navy' | 'deep-navy';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: SectionBackground;
  /** §3: space-32 major breaks (Home only) vs the default space-16/space-24 rhythm. */
  spacing?: 'default' | 'major';
  narrow?: boolean;
  id?: string;
}

const backgroundClasses: Record<SectionBackground, string> = {
  white: 'bg-white text-text-dark',
  soft: 'bg-bg-soft text-text-dark',
  navy: 'bg-primary-navy text-white',
  'deep-navy': 'bg-deep-navy text-white',
};

/** §3: section vertical padding - space-16 (64px) mobile, space-24 (96px) desktop. */
export function Section({
  children,
  className,
  background = 'white',
  spacing = 'default',
  narrow = false,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        backgroundClasses[background],
        spacing === 'major' ? 'py-16 md:py-32' : 'py-16 md:py-24',
        className,
      )}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
