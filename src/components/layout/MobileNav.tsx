import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher, ThemeToggle } from '@/components/common';
import { NAV_ITEMS } from '@/config/navigation';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { cn } from '@/lib/cn';
import { SectionLink } from './SectionLink';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
  showActive: boolean;
}

/**
 * Tiroir de navigation mobile : piège de focus, fermeture par Échap,
 * verrouillage du défilement du corps et cibles tactiles de 44 px minimum.
 */
export function MobileNav({ open, onClose, activeId, showActive }: MobileNavProps) {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(open, panelRef, onClose);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 xl:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          />
          <motion.div
            id="mobile-nav"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('a11y.mobileNavigation')}
            tabIndex={-1}
            className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-40 overflow-y-auto border-t border-border bg-bg shadow-soft xl:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex min-h-full flex-col">
              <div className="flex items-center justify-between border-b border-border px-gutter py-2">
                <span className="font-mono text-xs tracking-[0.16em] text-text-muted uppercase">
                  {t('a11y.mobileNavigation')}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('a11y.closeMenu')}
                  className="grid h-11 w-11 place-items-center rounded-sm border border-border bg-surface text-text transition-brand hover:border-border-strong"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label={t('a11y.mainNavigation')} className="flex-1 px-2 py-3">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const isActive = showActive && activeId === item.id;

                    return (
                      <li key={item.id}>
                        <SectionLink
                          sectionId={item.id}
                          onNavigate={onClose}
                          aria-current={isActive ? 'location' : undefined}
                          className={cn(
                            'flex min-h-11 items-center rounded-sm px-3 text-base transition-brand',
                            isActive
                              ? 'bg-accent-soft text-accent'
                              : 'text-text-muted hover:bg-surface hover:text-text',
                          )}
                        >
                          {t(item.labelKey)}
                        </SectionLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex flex-col gap-3 border-t border-border px-gutter py-4">
                <ThemeToggle size="lg" className="w-full" />
                <LanguageSwitcher size="lg" className="w-full" />
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
