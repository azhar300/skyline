import { useEffect } from 'react';
import { applySEO, buildTitle, type SEOInput } from '@/lib/seo';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogType?: SEOInput['ogType'];
  isHome?: boolean;
  noIndex?: boolean;
}

/** Drop into any page component to set title/meta/OG for that route. */
export function SEO({ title, description, path, ogImage, ogType, isHome = false, noIndex }: SEOProps) {
  useEffect(() => {
    applySEO({
      title: buildTitle(title, isHome),
      description,
      path,
      ogImage,
      ogType,
      noIndex,
    });
  }, [title, description, path, ogImage, ogType, isHome, noIndex]);

  return null;
}
