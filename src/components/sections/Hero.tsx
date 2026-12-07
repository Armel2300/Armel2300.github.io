import {
  m,
  stagger,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'framer-motion';
import { Briefcase, FolderGit2, Globe, Mail, MessageCircle, type LucideIcon } from 'lucide-react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, Container, CvDownloadButtons, Icon, Tag } from '@/components/common';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { scrollToSection } from '@/lib/scroll';
import type { SocialLink } from '@/types/site';
import { NetworkTopology } from './NetworkTopology';

const DOMAINS = ['javascript', 'web', 'sql', 'uiux'] as const;

const SOCIAL_ICONS: Record<SocialLink['id'], LucideIcon> = {
  github: FolderGit2,
  linkedin: Briefcase,
  whatsapp: MessageCircle,
  email: Mail,
  website: Globe,
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: stagger(0.06, { startDelay: 0.03 }),
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1] },
  },
};

function isConfiguredLink(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.length > 0 && !trimmed.includes('[À COMPLÉTER') && !trimmed.includes('[TO FILL IN')
  );
}

interface FloatingBadgeProps {
  title: string;
  subtitle: string;
  className?: string;
}

function FloatingTechBadge({ title, subtitle, className = '' }: FloatingBadgeProps) {
  return (
    <div
      className={`rounded-md border border-border bg-surface px-3.5 py-2 shadow-soft ${className}`}
    >
      <p className="font-mono text-xs font-medium text-text">{title}</p>
      <p className="text-xs text-accent">{subtitle}</p>
    </div>
  );
}

function HeroVisual() {
  const { t } = useTranslation();
  const showPhoto = siteConfig.displayFlags.showPhoto;

  return (
    <div className="relative z-10 flex flex-col items-center gap-4 sm:py-6">
      <div className="relative grid aspect-square w-60 place-items-center rounded-full border-2 border-accent-border bg-surface shadow-elevated sm:w-72">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-accent-border/70"
        />

        {showPhoto ? (
          <img
            src={siteConfig.photoPath}
            alt={t('hero.portraitAlt')}
            width={640}
            height={640}
            decoding="async"
            className="h-full w-full rounded-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 text-center">
            <span className="font-display text-6xl font-bold tracking-[0.06em] text-accent sm:text-7xl">
              {t('hero.portraitPlaceholder')}
            </span>
            <span className="font-mono text-xs tracking-[0.12em] text-text-muted uppercase">
              {t('hero.portraitCaption')}
            </span>
          </div>
        )}

        <FloatingTechBadge
          title={t('hero.floatingTags.web.title')}
          subtitle={t('hero.floatingTags.web.subtitle')}
          className="hidden sm:block sm:absolute sm:-top-3 sm:-left-10"
        />
        <FloatingTechBadge
          title={t('hero.floatingTags.automation.title')}
          subtitle={t('hero.floatingTags.automation.subtitle')}
          className="hidden sm:block sm:absolute sm:top-1/2 sm:-right-12 sm:-translate-y-1/2"
        />
        <FloatingTechBadge
          title={t('hero.floatingTags.mobile.title')}
          subtitle={t('hero.floatingTags.mobile.subtitle')}
          className="hidden sm:block sm:absolute sm:-bottom-3 sm:left-4"
        />
      </div>

      <div className="grid w-full grid-cols-1 gap-2 sm:hidden">
        <FloatingTechBadge
          title={t('hero.floatingTags.web.title')}
          subtitle={t('hero.floatingTags.web.subtitle')}
        />
        <FloatingTechBadge
          title={t('hero.floatingTags.automation.title')}
          subtitle={t('hero.floatingTags.automation.subtitle')}
        />
        <FloatingTechBadge
          title={t('hero.floatingTags.mobile.title')}
          subtitle={t('hero.floatingTags.mobile.subtitle')}
        />
      </div>
    </div>
  );
}

/**
 * Section d'accueil : badge de disponibilité, titre deux lignes, rôle, domaines,
 * actions, liens sociaux en pastilles et cercle « AB » avec étiquettes flottantes.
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

  const visibleSocials = siteConfig.socials.filter(
    (social) => social.enabled && isConfiguredLink(social.href),
  );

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
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,25rem)] lg:gap-16">
          <m.div
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? false : 'show'}
            variants={containerVariants}
            className="flex flex-col items-start gap-5"
          >
            {availability.enabled ? (
              <m.div variants={itemVariants}>
                <Badge variant="accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {availability.label[language]}
                </Badge>
              </m.div>
            ) : null}

            <m.h1
              id="hero-title"
              variants={itemVariants}
              className="font-display text-4xl font-bold tracking-[-0.03em] uppercase sm:text-5xl"
            >
              <span className="block text-text">{t('hero.firstName')}</span>
              <span className="block text-accent">{t('hero.lastName')}</span>
            </m.h1>

            <m.p
              variants={itemVariants}
              className="max-w-2xl text-lg font-medium text-text sm:text-xl"
            >
              {siteConfig.role[language]}
            </m.p>

            <m.ul
              variants={itemVariants}
              aria-label={t('hero.domainsLabel')}
              className="flex flex-wrap gap-2"
            >
              {DOMAINS.map((domain) => (
                <li key={domain}>
                  <Tag>{t(`hero.domains.${domain}`)}</Tag>
                </li>
              ))}
            </m.ul>

            <m.p variants={itemVariants} className="max-w-2xl text-base text-text-muted sm:text-lg">
              {t('hero.intro')}
            </m.p>

            <m.div variants={itemVariants} className="flex w-full flex-col gap-4 pt-2">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    scrollToSection('projets');
                  }}
                >
                  {t('hero.actions.viewProjects')}
                </Button>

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
              </div>

              {visibleSocials.length > 0 ? (
                <ul
                  aria-label={t('hero.socialsLabel')}
                  className="flex flex-wrap items-center gap-2"
                >
                  {visibleSocials.map((social) => {
                    const SocialIcon = SOCIAL_ICONS[social.id];
                    const isExternal = social.href.startsWith('http');

                    return (
                      <li key={social.id}>
                        <a
                          href={social.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text transition-brand hover:border-accent hover:text-accent"
                        >
                          <Icon icon={SocialIcon} size="sm" />
                          <span>{social.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              <CvDownloadButtons size="md" fullWidthOnMobile />
            </m.div>
          </m.div>

          <m.div
            className="relative mx-auto w-full max-w-sm lg:mx-0"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              delay: reduceMotion ? 0 : 0.1,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 w-[34rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-35 sm:opacity-55"
            >
              <m.div style={{ x: parallaxX, y: parallaxY }} className="text-accent">
                <NetworkTopology className="h-auto w-full" />
              </m.div>
            </div>

            <HeroVisual />
          </m.div>
        </div>
      </Container>
    </section>
  );
}
