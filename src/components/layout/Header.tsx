import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { LanguageSwitcher, ThemeToggle } from '@/components/common';
import { NAV_ITEMS, SECTION_IDS } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/cn';
import { MobileNav } from './MobileNav';
import { SectionLink } from './SectionLink';

/**
 * En-tête global : wordmark à gauche, navigation centrée (xl et plus),
 * réglages de langue et de thème à droite, menu compact en dessous.
 * Seule surface autorisée à utiliser un léger effet de verre.
 */
export function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const activeId = useScrollSpy(SECTION_IDS, isHome);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 80rem)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    desktopQuery.addEventListener('change', handleChange);

    return () => {
      desktopQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <>
      <header
        id="site-header"
        className="sticky top-0 z-50 h-[var(--header-height)] border-b border-border bg-surface/85 backdrop-blur-md supports-[backdrop-filter]:bg-surface/65"
      >
        <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-gutter">
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
            }}
            aria-label={t('a11y.homeLink')}
            className="col-start-1 inline-flex items-center gap-2.5 rounded-sm"
          >
            <span
              className="grid h-9 w-9 place-items-center rounded-sm border border-accent-border bg-accent-soft font-display text-sm font-semibold tracking-[0.06em] text-accent before:content-['AB']"
              aria-hidden="true"
            />
            <span className="hidden font-display text-sm font-semibold tracking-tight text-text sm:inline">
              {siteConfig.shortName}
            </span>
          </Link>

          <nav
            aria-label={t('a11y.mainNavigation')}
            className="col-start-2 hidden justify-self-center xl:block"
          >
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeId === item.id;

                return (
                  <li key={item.id} className="relative">
                    <SectionLink
                      sectionId={item.id}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative inline-flex h-9 items-center rounded-sm px-2 text-sm transition-brand',
                        isActive ? 'text-accent' : 'text-text-muted hover:text-text',
                      )}
                    >
                      {t(item.labelKey)}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-indicator"
                          className="absolute inset-x-2 -bottom-[3px] h-0.5 rounded-full bg-accent"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                        />
                      ) : null}
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="col-start-3 hidden items-center gap-2 justify-self-end xl:flex">
            <ThemeToggle compact />
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={(event) => {
              // Garantit que le focus revient au déclencheur à la fermeture du tiroir,
              // y compris pour une activation programmatique.
              event.currentTarget.focus();
              setMenuOpen((open) => !open);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={t(menuOpen ? 'a11y.closeMenu' : 'a11y.openMenu')}
            className="col-start-3 grid h-11 w-11 place-items-center justify-self-end rounded-sm border border-border bg-surface text-text transition-brand hover:border-border-strong xl:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <motion.span
                className="absolute top-0.5 left-0 block h-0.5 w-5 rounded-full bg-current"
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.18 }}
              />
              <motion.span
                className="absolute top-[6px] left-0 block h-0.5 w-5 rounded-full bg-current"
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.12 }}
              />
              <motion.span
                className="absolute top-[10px] left-0 block h-0.5 w-5 rounded-full bg-current"
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.18 }}
              />
            </span>
          </button>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
        }}
        activeId={activeId}
        showActive={isHome}
      />
    </>
  );
}
