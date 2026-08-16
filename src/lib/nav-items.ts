// src/lib/nav-items.ts
// Nav order per ARCHITECTURE.md §1. "Request a Quote" is a persistent CTA
// button, not a nav link - it is not in this list. Credentials is reachable
// from the footer only, not primary nav.

export interface NavItem {
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'OEM & Private Label', path: '/oem-private-label' },
  { label: 'Manufacturing', path: '/manufacturing' },
  { label: 'Quality', path: '/quality' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];
