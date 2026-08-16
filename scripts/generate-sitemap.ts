// scripts/generate-sitemap.ts
// Run via `npm run build` (see package.json). Writes public/sitemap.xml
// from the same data source the app itself uses (src/lib/sitemap-data.ts),
// so the sitemap can never drift from the actual route list as products
// are added.

import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getAllSitemapEntries } from '../src/lib/sitemap-data';

const SITE_URL = 'https://www.skylineglobalindustries.com'; // placeholder domain - confirm before launch

function buildSitemapXml(): string {
  const entries = getAllSitemapEntries();
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const outputPath = resolve(process.cwd(), 'public/sitemap.xml');
writeFileSync(outputPath, buildSitemapXml(), 'utf-8');
console.log(`sitemap.xml written to ${outputPath}`);
