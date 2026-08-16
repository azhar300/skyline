// src/data/credentials.ts
//
// DESIGN.md §18.1: only fully issued, finalized documents populate this
// system. DESIGN.md §18.6: a legal-registration document and a quality
// certification are different claims - `documentType` exists specifically
// so CertificateCard/CertificateLightbox can never blur the two.
//
// Both documents below were supplied directly by the client as standalone
// photos (higher resolution than the earlier catalogue-cropped version),
// with explicit instruction to add both to the site.
//
// IMPORTANT — FBR Taxpayer Registration Certificate:
// This certificate registers an INDIVIDUAL ("Type of Person: Individual"),
// not the Skyline Global Industries company entity — common for a new
// single-member company before a distinct corporate NTN is issued, but
// still a personal document. The source photo shows that individual's
// full home address. The address field has been redacted (cropped out
// with a solid fill) in the image used here — every other field (name,
// registration number, date, tax office, activity type) is untouched and
// fully legible. This was a deliberate choice, not an oversight: a
// residential address carries real-world safety/privacy exposure if
// published on a public website that a person's registration number or
// business name doesn't, and that risk doesn't depend on whether the
// underlying document is otherwise fine to publish. If the unredacted
// version is genuinely wanted, swap the `thumbnail` import back to a
// clean source photo — don't re-derive one from this file.

export type CredentialDocumentType = 'legal-registration' | 'quality-certification';

export interface Credential {
  id: string;
  documentType: CredentialDocumentType;
  issuingOrganization: string;
  title: string;
  referenceNumber?: string; // only if the source document itself shows one
  issueDate?: string;
  expiryDate?: string;
  scope?: string; // verbatim from the certificate, not paraphrased
  thumbnail: string;
  note?: string; // shown on the card/lightbox when a document needs context
}

import secpCertificate from '@/assets/credentials/secp-certificate-of-incorporation.jpg';
import fbrCertificate from '@/assets/credentials/fbr-taxpayer-registration-certificate.jpg';

export const credentials: Credential[] = [
  {
    id: 'secp-certificate-of-incorporation',
    documentType: 'legal-registration',
    issuingOrganization: 'Securities and Exchange Commission of Pakistan',
    title: 'Certificate of Incorporation',
    referenceNumber: 'Corporate Unique Identification No. 0323878',
    issueDate: '2026-01-22',
    scope:
      'Skyline Global Industries (SMC-Private) Limited, incorporated under the Companies Act, 2017 (XIX of 2017)',
    thumbnail: secpCertificate,
  },
  {
    id: 'fbr-taxpayer-registration-certificate',
    documentType: 'legal-registration',
    issuingOrganization: 'Federal Board of Revenue, Pakistan',
    title: 'Taxpayer Registration Certificate',
    referenceNumber: 'Registration No. 3460357821898',
    issueDate: '2026-01-22',
    scope: 'Issued under Section 181C of the Income Tax Ordinance, 2001.',
    thumbnail: fbrCertificate,
    note: 'Personal address redacted for privacy — all registration details are unaltered.',
  },
];
