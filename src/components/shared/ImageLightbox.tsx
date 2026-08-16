import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton } from '@/components/primitives/IconButton';

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/** Same interaction contract as CertificateLightbox: portal, focus-trapped, Escape to close. */
export function ImageLightbox({ images, index, onClose, onNavigate }: ImageLightboxProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const current = open ? images[index] : null;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && index !== null) onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft' && index !== null) onNavigate((index - 1 + images.length) % images.length);
    }

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [open, index, images.length, onClose, onNavigate]);

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-navy/80 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center outline-none"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <IconButton
              icon={<X className="size-5" />}
              label="Close"
              onClick={onClose}
              className="absolute -top-3 right-0 z-10 bg-white"
            />
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
            />
            {current.caption && <p className="mt-4 text-body-sm text-white">{current.caption}</p>}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => onNavigate((index! - 1 + images.length) % images.length)}
                  className="absolute left-0 top-1/2 flex size-11 -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-navy shadow-sm sm:-translate-x-14"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => onNavigate((index! + 1) % images.length)}
                  className="absolute right-0 top-1/2 flex size-11 translate-x-4 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-navy shadow-sm sm:translate-x-14"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
