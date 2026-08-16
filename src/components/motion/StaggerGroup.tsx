import { Children, isValidElement, cloneElement, type ReactNode, type ReactElement } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface ScrollRevealChildProps {
  index?: number;
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
}

/**
 * §14: wraps ProductGrid/CredentialsStrip-style children, staggering
 * ScrollReveal children 60-80ms apart, capped at 6 items so long grids
 * don't produce a visibly long cascade - batches items past 6 with no
 * additional delay. Expects each direct child to itself be a ScrollReveal,
 * or any component that forwards an `index` prop to one.
 */
export function StaggerGroup({ children, className }: StaggerGroupProps) {
  const items = Children.toArray(children);

  return (
    <div className={className}>
      {items.map((child, index) => {
        if (isValidElement(child)) {
          const element = child as ReactElement<ScrollRevealChildProps>;
          return cloneElement(element, { index, key: element.key ?? index });
        }
        return <ScrollReveal key={index} index={index}>{child}</ScrollReveal>;
      })}
    </div>
  );
}
