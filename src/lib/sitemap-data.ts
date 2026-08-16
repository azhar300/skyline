// src/lib/sitemap-data.ts
// Single source for build-time sitemap generation (ARCHITECTURE.md §8/§10).
// Static routes are listed once here; product routes are derived from
// products.ts so the sitemap never goes stale as products are added.

import { categoryMeta, products } from '../data/products';

export interface SitemapEntry {
  path: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

export const staticRoutes: SitemapEntry[] = [
  { path: '/', changefreq: 'monthly', priority: 1.0 },
  { path: '/about', changefreq: 'yearly', priority: 0.7 },
  { path: '/products', changefreq: 'weekly', priority: 0.9 },
  { path: '/oem-private-label', changefreq: 'monthly', priority: 0.9 },
  { path: '/manufacturing', changefreq: 'yearly', priority: 0.6 },
  { path: '/quality', changefreq: 'yearly', priority: 0.6 },
  { path: '/credentials', changefreq: 'yearly', priority: 0.5 },
  { path: '/gallery', changefreq: 'monthly', priority: 0.5 },
  { path: '/contact', changefreq: 'yearly', priority: 0.8 },
];

export function getCategoryRoutes(): SitemapEntry[] {
  return categoryMeta.map((c) => ({
    path: `/products/${c.category}`,
    changefreq: 'weekly',
    priority: 0.8,
  }));
}

export function getProductRoutes(): SitemapEntry[] {
  return products.map((p) => ({
    path: `/products/${p.category}/${p.slug}`,
    changefreq: 'monthly',
    priority: 0.7,
  }));
}

export function getAllSitemapEntries(): SitemapEntry[] {
  return [...staticRoutes, ...getCategoryRoutes(), ...getProductRoutes()];
}
