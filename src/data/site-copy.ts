// src/data/site-copy.ts
//
// Every string here is sourced directly from the client's product catalogue
// PDF (pages 1-3, 11) - nothing here is invented. Kept in one file so it's
// easy to audit against the source document, and so Home's teaser sections
// and the corresponding full pages never drift into inconsistent wording.
// If a fact needs updating, it should be checked against the catalogue
// (or a newer client-approved source) before this file changes.

export const siteCopy = {
  // Catalogue page 1
  masthead: 'Manufacturers & Exporters of Premium Quality Gloves',

  // Catalogue page 2 ("About Skyline Global Industries")
  tagline: 'Manufacturing Premium Gloves for Global Brands, Wholesalers & Distributors.',
  aboutPillars: [
    {
      title: 'OEM & Private Label Production',
      description: 'Custom manufacturing built around your brand and specifications.',
    },
    {
      title: 'Modern Machinery & Precision Production',
      description: 'Production equipped for consistent, precise output.',
    },
    {
      title: 'Strict Quality Control at Every Stage',
      description: 'Quality checks built into each stage of production.',
    },
    {
      title: 'Serving Clients Across Global Market',
      description: 'Supplying brands, wholesalers, and distributors internationally.',
    },
  ],

  // Catalogue page 3 ("OEM & Private Label Manufacturing")
  oemCapabilities: [
    'Custom Glove Design',
    'Custom Logo Printing',
    'Private Label Branding',
    'Custom Packaging',
    'Premium Quality Materials',
    'Low Minimum Order Quantity (MOQ)',
    'Fast Sampling & Production',
  ],
  oemFooterLine: 'Any Design. Any Material. Any Quantity — Made to Order.',

  // Catalogue page 11 ("Our Commitment")
  commitments: [
    { title: 'Quality', description: 'We never compromise on quality.' },
    { title: 'Innovation', description: 'We use the latest technology and techniques.' },
    { title: 'Customer Satisfaction', description: 'Your satisfaction is our top priority.' },
    { title: 'Trust & Reliability', description: 'Building long-term relationships through trust and reliability.' },
  ],
} as const;
