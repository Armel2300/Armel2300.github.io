import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';

const BRAND_SCREEN_KEY = 'portfolio-brand-seen';
const VISIBLE_DURATION = 550;
const FADE_DURATION = 0.18;

function hasSeenBrandScreen(): boolean {
  try {
    return window.sessionStorage.getItem(BRAND_SCREEN_KEY) === '1';
  } catch {
    return true;
  }
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Écran de marque très court (≤ 750 ms au total).
 * `pointer-events-none` + rendu du reste de l'application : il ne bloque jamais.
 * Affiché une seule fois par session, jamais en mouvement réduit.
 */
export function BrandScreen() {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(() => !prefersReducedMotion() && !hasSeenBrandScreen());

  useEffect(() => {
    if (!visible) {
      return;
    }

    try {
      window.sessionStorage.setItem(BRAND_SCREEN_KEY, '1');
    } catch {
      // Stockage indisponible : l'écran reste ponctuel, sans conséquence.
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, VISIBLE_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_DURATION, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-md border border-accent-border bg-accent-soft font-display text-lg font-semibold tracking-[0.08em] text-accent">
              AB
            </span>
            <p className="font-display text-lg font-semibold text-text">{siteConfig.shortName}</p>
            <p className="font-mono text-xs tracking-[0.16em] text-text-muted uppercase">
              {siteConfig.role[language]}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
