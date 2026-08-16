import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** §8.1: shadow-sm -> shadow-md + 2px lift on hover, 150ms. */
  hoverable?: boolean;
  as?: 'div' | 'article';
}

/** §8.1: white bg, 1px border, radius-md, shadow-sm default. */
export function Card({ children, className, hoverable = false, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-md border border-border bg-white p-6 shadow-sm md:p-8',
        hoverable &&
          'transition-[transform,box-shadow] duration-150 ease-in-out hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
