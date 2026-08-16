import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { IconButton } from '@/components/primitives/IconButton';
import type { Credential } from '@/data/credentials';

interface CertificateLightboxProps {
  credential: Credential | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/** §18.3: full document + metadata panel, Escape to close, focus-trapped, navy/60% backdrop. */
export function CertificateLightbox({ credential, onClose }: CertificateLightboxProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!credential) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [credential, onClose]);

  return createPortal(
    <AnimatePresence>
      {credential && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-navy/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
            className="grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-lg bg-white shadow-lg md:grid-cols-[3fr_2fr]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center bg-bg-soft p-6">
              <img
                src={credential.thumbnail}
                alt={`${credential.title} - ${credential.issuingOrganization}`}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="relative p-6 md:p-8">
              <IconButton
                icon={<X className="size-5" />}
                label="Close"
                onClick={onClose}
                className="absolute right-3 top-3"
              />
              <p className="text-eyebrow uppercase text-cyan">{credential.issuingOrganization}</p>
              <h2 id="certificate-lightbox-title" className="mt-1 text-h4 text-text-dark">
                {credential.title}
              </h2>

              <dl className="mt-6 space-y-3">
                {credential.referenceNumber && (
                  <div>
                    <dt className="text-body-sm text-text-muted">Reference</dt>
                    <dd className="font-mono text-mono text-text-dark">{credential.referenceNumber}</dd>
                  </div>
                )}
                {credential.issueDate && (
                  <div>
                    <dt className="text-body-sm text-text-muted">Issued</dt>
                    <dd className="text-body-sm text-text-dark">{credential.issueDate}</dd>
                  </div>
                )}
                {credential.expiryDate && (
                  <div>
                    <dt className="text-body-sm text-text-muted">Expires</dt>
                    <dd className="text-body-sm text-text-dark">{credential.expiryDate}</dd>
                  </div>
                )}
                {credential.scope && (
                  <div>
                    <dt className="text-body-sm text-text-muted">Scope</dt>
                    <dd className="text-body-sm text-text-dark">{credential.scope}</dd>
                  </div>
                )}
              </dl>

              {credential.note && (
                <p className="mt-6 rounded-sm border border-border bg-bg-soft p-3 text-body-sm text-text-muted">
                  {credential.note}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
