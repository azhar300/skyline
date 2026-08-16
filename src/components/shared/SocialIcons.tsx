import type { SVGProps } from 'react';

/**
 * Lucide (this project's icon set) deliberately excludes brand/social
 * icons, so these are minimal currentColor glyphs built for this project -
 * used only to link to the client's own confirmed official accounts.
 */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h2.5l.5-4H13V7a1 1 0 0 1 1-1h2z" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M16.5 3c.4 2.1 1.8 3.6 4 3.9v2.8c-1.5.1-2.9-.4-4-1.2v6.8a5.6 5.6 0 1 1-4.9-5.6v2.9a2.8 2.8 0 1 0 2 2.7V3h2.9z" />
    </svg>
  );
}
