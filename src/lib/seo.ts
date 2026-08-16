// src/lib/seo.ts
// Meta/OG/JSON-LD helpers per ARCHITECTURE.md §8. No dependency added for
// this (e.g. react-helmet-async) - §9's performance strategy limits runtime
// deps to Framer Motion + Lucide beyond React/Router, so this is a small
// direct document.head manipulation layer instead, consumed by
// components/shared/SEO.tsx.

const SITE_NAME = 'Skyline Global Industries';
const DEFAULT_OG_IMAGE = '/og/default.jpg';
const SITE_URL = 'https://www.skylineglobalindustries.com'; // placeholder domain - confirm before launch

export interface SEOInput {
  title: string; // page/product name only - buildTitle() applies the template
  description: string; // hand-written, 150-160 chars for static pages
  path: string; // route path, e.g. "/products/rugby-gloves/slgi-rag-01"
  ogImage?: string;
  ogType?: 'website' | 'product';
  noIndex?: boolean;
}

export function buildTitle(pageTitle: string, isHome = false): string {
  if (isHome) {
    return `${SITE_NAME} | Premium Glove Manufacturer & Exporter, Sialkot`;
  }
  return `${pageTitle} | ${SITE_NAME}`;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Applies title/meta/OG tags for the current route. Called from useSEO(). */
export function applySEO(input: SEOInput) {
  document.title = input.title;
  setMetaTag('name', 'description', input.description);
  setMetaTag('property', 'og:title', input.title);
  setMetaTag('property', 'og:description', input.description);
  setMetaTag('property', 'og:image', input.ogImage ?? DEFAULT_OG_IMAGE);
  setMetaTag('property', 'og:type', input.ogType ?? 'website');
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setLinkTag('canonical', `${SITE_URL}${input.path}`);

  let robotsTag = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (input.noIndex) {
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute('content', 'noindex, nofollow');
  } else if (robotsTag) {
    robotsTag.remove();
  }
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function setOrganizationSchema() {
  upsertJsonLd('ld-organization', {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sialkot',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
  });
}

export function setBreadcrumbSchema(items: { name: string; path: string }[]) {
  upsertJsonLd('ld-breadcrumb', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  });
}

/**
 * Product schema - no offers/price/rating, per ARCHITECTURE.md §8: this is
 * not e-commerce and no such data exists. Never populate those fields even
 * if a future product record happens to carry a price.
 */
export function setProductSchema(product: { name: string; image: string; description: string; category: string }) {
  upsertJsonLd('ld-product', {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    category: product.category,
  });
}

export function clearProductSchema() {
  document.getElementById('ld-product')?.remove();
}
