import { useState } from 'react';
import type { Credential } from '@/data/credentials';
import { CertificateLightbox } from './CertificateLightbox';

interface CertificateCardProps {
  credential: Credential;
}

/** §18.2: portrait 3:4 thumbnail (contain, not cover), gold top rule, fields omitted if source lacks them. */
export function CertificateCard({ credential }: CertificateCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="overflow-hidden rounded-md border border-border">
        <div className="h-1 bg-gold" aria-hidden="true" />
        <div className="flex aspect-[3/4] items-center justify-center bg-bg-soft p-4">
          <img
            src={credential.thumbnail}
            alt={`${credential.title} - ${credential.issuingOrganization}`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div className="p-6">
          <p className="text-eyebrow uppercase text-cyan">{credential.issuingOrganization}</p>
          <h3 className="mt-1 text-h4 text-text-dark">{credential.title}</h3>

          {credential.referenceNumber && (
            <p className="mt-3 font-mono text-mono text-text-muted">{credential.referenceNumber}</p>
          )}
          {(credential.issueDate || credential.expiryDate) && (
            <p className="mt-1 text-body-sm text-text-muted">
              {credential.issueDate && <>Issued {credential.issueDate}</>}
              {credential.issueDate && credential.expiryDate && ' \u00b7 '}
              {credential.expiryDate && <>Expires {credential.expiryDate}</>}
            </p>
          )}
          {credential.scope && <p className="mt-3 text-body-sm text-text-dark">{credential.scope}</p>}
          {credential.note && (
            <p className="mt-3 text-body-sm text-text-muted italic">{credential.note}</p>
          )}

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-4 text-button text-blue transition-colors duration-150 hover:text-cyan hover:underline"
          >
            View Certificate &rarr;
          </button>
        </div>
      </div>

      <CertificateLightbox credential={open ? credential : null} onClose={() => setOpen(false)} />
    </>
  );
}
