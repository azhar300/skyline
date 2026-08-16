import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Button } from '@/components/primitives/Button';
import { CutLineDivider } from '@/components/motion/CutLineDivider';
import { Container } from '@/components/layout/Container';

const STEP = 0.08;
const EASE_ENTRANCE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * §14: one orchestrated AnimatePresence-style load sequence - headline ->
 * subhead -> CTAs -> visual - defined once here, not reused as a pattern
 * elsewhere. Headline/CTA copy is the approved wording from ARCHITECTURE.md
 * §3.1, not invented here.
 *
 * Supporting visual: no factory/product hero photography has been approved
 * yet (ARCHITECTURE.md §11 open items). Rather than use unrelated stock
 * photography - explicitly ruled out by DESIGN.md §13 - this renders a
 * brand-pattern placeholder panel. Swap for real photography once sourced.
 */
export function HomeHero() {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: shouldReduceMotion ? 0 : i * STEP, duration: shouldReduceMotion ? 0.1 : 0.6, ease: EASE_ENTRANCE },
    }),
  };

  return (
    <div className="bg-primary-navy text-white">
      <Container className="grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <motion.h1
            className="text-display text-white"
            custom={0}
            initial="hidden"
            animate="visible"
            variants={variants}
          >
            Premium Glove Manufacturing for Global Brands
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[50ch] text-body-lg text-text-on-navy-muted"
            custom={1}
            initial="hidden"
            animate="visible"
            variants={variants}
          >
            OEM &middot; Private Label &middot; Custom Manufacturing &middot; International B2B Supply
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={variants}
          >
            <Button href="/products" variant="primary" size="hero" withArrow>
              Explore Products
            </Button>
            <Button href="/contact" variant="on-dark" size="hero">
              Request a Quote
            </Button>
          </motion.div>
        </div>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={variants}
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br from-deep-navy to-primary-navy"
        >
          <div className="absolute inset-6 border border-white/15" />
          <CutLineDivider onDark className="absolute left-6 right-6 top-1/2" />
        </motion.div>
      </Container>
    </div>
  );
}
