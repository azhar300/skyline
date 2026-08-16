import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { IconButton } from '@/components/primitives/IconButton';
import { Button } from '@/components/primitives/Button';
import { navItems } from '@/lib/nav-items';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

/** §9.1: full-screen navy overlay, text-h3 nav items, 40ms stagger fade-up entrance. */
export function MobileNav({ open, onClose }: MobileNavProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-primary-navy lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex h-16 items-center justify-end px-4">
            <IconButton icon={<X className="size-6" />} label="Close menu" variant="on-dark" onClick={onClose} />
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-2 px-8 pb-16">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : index * 0.04, duration: 0.3 }}
              >
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block py-3 text-h3 ${isActive ? 'text-cyan' : 'text-white'}`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : navItems.length * 0.04, duration: 0.3 }}
              className="mt-6"
            >
              <Button href="/contact" variant="primary" size="hero" onClick={onClose} className="w-full">
                Request a Quote
              </Button>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
