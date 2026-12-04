import {
  motion,
  stagger,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'framer-motion';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Container, Tag } from '@/components/common';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { scrollToSection } from '@/lib/scroll';
import { NetworkTopology } from './NetworkTopology';

const DOMAINS = ['software', 'networks', 'systems'] as const;

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: stagger(0.07, { startDelay: 0.04 }),
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] },
  },
};

function HeroPortrait() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const showPhoto = siteConfig.displayFlags.showPhoto;

  return (
    <figure className="relative z-10 flex flex-col gap-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-surface shadow-soft">
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 h-7 w-7 border-t border-l border-accent opacity-70"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 h-7 w-7 border-t border-r border-accent opacity-70"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 h-7 w-7 border-b border-l border-accent opacity-70"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 h-7 w-7 border-r border-b border-accent opacity-70"
        />

        {showPhoto ? (
          <img
            src={siteConfig.photoPath}
            alt={t('hero.portraitAlt')}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <span
              aria-hidden="true"
              className="font-display text-6xl font-semibold tracking-[0.06em] text-accent"
            >
              AB
            </span>
            <span className="font-mono text-xs tracking-[0.08em] text-text-muted">
              {t('hero.portraitPlaceholder')}
            </span>
          </div>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-3 font-mono text-xs text-text-muted">
        <span className="tracking-[0.12em] uppercase">{t('hero.portraitCaption')}</span>
        <span>
          {siteConfig.location.city} · {siteConfig.location.country[language]}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Section d'accueil : identité, positionnement, domaines, actions principales,
 * portrait en attente et topologie réseau décorative avec parallaxe légère.
 */
export function Hero() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const parallaxX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.4 });
  const parallaxY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.4 });
  const availability = siteConfig.displayFlags.availabilityBadge;
  const cvAvailable = siteConfig.displayFlags.showCvDownload;

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 22);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 16);
  };

  const resetParallax = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh_-_var(--header-height))] items-center overflow-hidden border-b border-border py-16 sm:py-20 lg:py-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
      onPointerCancel={resetParallax}
    >
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,24rem)] lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? false : 'show'}
            variants={containerVariants}
            className="flex flex-col items-start gap-6"
          >
            {availability.enabled ? (
              <motion.div variants={itemVariants}>
                <Badge variant="accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {availability.label[language]}
                </Badge>
              </motion.div>
            ) : null}

            <motion.h1
              id="hero-title"
              variants={itemVariants}
              className="font-display text-4xl tracking-[-0.03em] text-text uppercase sm:text-5xl"
            >
              {siteConfig.fullName}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-lg font-medium text-text sm:text-xl"
            >
              {t('hero.title')}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-base text-text-muted sm:text-lg"
            >
              {t('hero.intro')}
            </motion.p>

            <motion.ul
              variants={itemVariants}
              aria-label={t('hero.domainsLabel')}
              className="flex flex-wrap gap-2"
            >
              {DOMAINS.map((domain) => (
                <li key={domain}>
                  <Tag>{t(`hero.domains.${domain}`)}</Tag>
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={itemVariants}
              className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  scrollToSection('projets');
                }}
              >
                {t('hero.actions.viewProjects')}
              </Button>

              {cvAvailable ? (
                <a
                  href={siteConfig.cvPaths[language]}
                  download
                  className="inline-flex h-12 w-full items-center justify-center rounded-sm border border-border-strong bg-surface px-6 text-base font-medium text-text transition-brand hover:border-accent hover:text-accent sm:w-auto"
                >
                  {t('hero.actions.downloadCv')}
                </a>
              ) : (
                <Button size="lg" variant="secondary" disabled className="w-full sm:w-auto">
                  {t('hero.actions.cvSoon')}
                </Button>
              )}

              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() => {
                  scrollToSection('contact');
                }}
              >
                {t('hero.actions.contact')}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-sm lg:mx-0"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.12,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 w-[34rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40 sm:opacity-60"
            >
              <motion.div style={{ x: parallaxX, y: parallaxY }} className="text-accent">
                <NetworkTopology className="h-auto w-full" />
              </motion.div>
            </div>

            <HeroPortrait />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
