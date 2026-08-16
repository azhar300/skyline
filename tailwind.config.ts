/**
 * tailwind.config.ts
 *
 * Tailwind CSS v4 is CSS-first: the actual design-token configuration that
 * Tailwind reads lives in `src/styles/globals.css` inside the `@theme`
 * block, mapped 1:1 from DESIGN.md §1-§6. There is no JS/TS config object
 * for Tailwind itself to read in v4 - content detection is automatic and
 * theme values come from `@theme`.
 *
 * This file exists (per ARCHITECTURE.md §10's folder structure) as a plain
 * TypeScript export of the same token values, for the rare case a
 * non-Tailwind consumer needs a raw value - e.g. an inline SVG fill, a
 * canvas/chart library, or a value passed into Framer Motion outside of
 * className strings. Keep it in sync with `src/styles/globals.css` by hand;
 * if the two ever disagree, `globals.css` is the source of truth.
 */

export const tokens = {
  color: {
    primaryNavy: '#001337',
    deepNavy: '#003269',
    blue: '#003F83',
    cyan: '#0E92B5',
    teal: '#3A91A3',
    gold: '#DFAA4E',
    white: '#FFFFFF',
    bgSoft: '#F5F7FA',
    textDark: '#0B1117',
    textMuted: '#64748B',
    border: '#E2E8F0',
    cyanHover: '#0C7E9E',
    cyanTint10: '#E6F4F8',
    navyTint05: '#F1F4F8',
    blueTint10: '#E5EBF3',
    goldTint15: '#FBF3E4',
    borderDark: '#1B2A44',
    textOnNavyMuted: '#8FA3C4',
    success: '#1E8E5A',
    error: '#C0392B',
  },
  radius: {
    xs: '2px',
    sm: '6px',
    md: '10px',
    lg: '16px',
    full: '999px',
  },
  shadow: {
    xs: '0 1px 2px rgba(11,17,23,0.04)',
    sm: '0 2px 8px rgba(0,19,55,0.06)',
    md: '0 8px 24px rgba(0,19,55,0.10)',
    lg: '0 16px 40px rgba(0,19,55,0.14)',
    focus: '0 0 0 3px rgba(14,146,181,0.35)',
  },
  duration: {
    micro: 150,
    standard: 300,
    entrance: 500,
    hero: 700,
  },
  easeEntrance: [0.22, 1, 0.36, 1] as const,
} as const;

export type DesignTokens = typeof tokens;
