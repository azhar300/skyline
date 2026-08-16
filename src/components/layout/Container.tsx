import type { ReactNode, ElementType } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** §4: editorial/dark sections may use a narrower 8-col text container. */
  narrow?: boolean;
}

/** §4: max-width 1360px, centered, fluid side padding between 16px and 32px. */
export function Container({ children, className, as: Tag = 'div', narrow = false }: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-[clamp(1rem,4vw,2rem)]',
        narrow ? 'max-w-[760px]' : 'max-w-[1360px]',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
