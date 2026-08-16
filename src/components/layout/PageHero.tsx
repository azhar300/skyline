import type { ReactNode } from 'react';
import { Container } from './Container';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/shared/Breadcrumbs';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  supportingText?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
}

/** Consistent navy header banner for every internal (non-Home) page. */
export function PageHero({ eyebrow, title, supportingText, breadcrumbs, children }: PageHeroProps) {
  return (
    <div className="bg-primary-navy py-12 text-white md:py-16">
      <Container>
        {breadcrumbs && (
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbs} onDark />
          </div>
        )}
        {eyebrow && (
          <p className="mb-2 text-eyebrow uppercase text-cyan">{eyebrow}</p>
        )}
        <h1 className="text-h1 text-white">{title}</h1>
        {supportingText && (
          <p className="mt-4 max-w-[65ch] text-body-lg text-text-on-navy-muted">{supportingText}</p>
        )}
        {children}
      </Container>
    </div>
  );
}
