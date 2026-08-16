import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_ENTRANCE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger index within a parent StaggerGroup - offsets delay only. */
  index?: number;
  delayStep?: number;
}

/**
 * §14: fade + translateY(16px)->0, triggered once at 20% viewport
 * intersection. §14 / §16: prefers-reduced-motion collapses this to an
 * instant/100ms opacity-only fade for every consumer automatically - no
 * per-component reduced-motion handling needed elsewhere.
 */
export function ScrollReveal({ children, className, index = 0, delayStep = 0.07 }: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.1 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        ease: EASE_ENTRANCE,
        delay: Math.min(index, 6) * delayStep, // §14: cap stagger at 6 items
      }}
    >
      {children}
    </motion.div>
  );
}
