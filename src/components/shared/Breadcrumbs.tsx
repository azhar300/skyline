import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { setBreadcrumbSchema } from '@/lib/seo';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onDark?: boolean;
}

/**
 * Visible breadcrumb trail. Also writes matching BreadcrumbList JSON-LD
 * (ARCHITECTURE.md §8) so the visible trail and the schema can never drift
 * apart - one data source, two outputs.
 */
export function Breadcrumbs({ items, onDark = false }: BreadcrumbsProps) {
  useEffect(() => {
    setBreadcrumbSchema([{ name: 'Home', path: '/' }, ...items]);
  }, [items]);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-body-sm">
        <li className="flex items-center gap-1">
          <Link
            to="/"
            className={cn(
              'transition-colors duration-150',
              onDark ? 'text-text-on-navy-muted hover:text-white' : 'text-text-muted hover:text-text-dark',
            )}
          >
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn('font-medium', onDark ? 'text-white' : 'text-text-dark')}
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    to={item.path}
                    className={cn(
                      'transition-colors duration-150',
                      onDark ? 'text-text-on-navy-muted hover:text-white' : 'text-text-muted hover:text-text-dark',
                    )}
                  >
                    {item.name}
                  </Link>
                  <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
