import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Barre fine de progression du défilement.
 * Purement décorative : elle double une information déjà disponible au clavier
 * et n'a donc pas de rôle ARIA.
 */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.2,
    restDelta: 0.001,
  });
  const scaleX = reduceMotion ? scrollYProgress : smoothed;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
