import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Container, ExternalLink } from '@/components/common';
import { NAV_ITEMS } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { SectionLink } from './SectionLink';

function isConfiguredHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.length > 0 && !trimmed.includes('[À COMPLÉTER') && !trimmed.includes('[TO FILL IN')
  );
}

/** Pied de page global : logo AB, liens rapides, réseaux et mentions. */
export function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const visibleSocials = siteConfig.socials.filter(
    (social) => social.enabled && isConfiguredHref(social.href),
  );

  return (
    <footer className="border-t border-border bg-surface">
      <Container size="wide" className="flex flex-col gap-10 py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-9 w-9 place-items-center rounded-sm border border-accent-border bg-accent-soft font-display text-sm font-semibold tracking-[0.06em] text-accent"
                aria-hidden="true"
              >
                AB
              </span>
              <span className="font-display text-base font-semibold text-text">
                Armel BOSSOUKPO
              </span>
            </div>
            <p className="max-w-sm text-sm text-text-muted">{siteConfig.role[language]}</p>
            <p className="text-sm text-text-muted">
              {siteConfig.location.city}, {siteConfig.location.country[language]}
            </p>
          </div>

          <nav aria-label={t('a11y.footerNavigation')}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <SectionLink
                    sectionId={item.id}
                    className="inline-flex min-h-9 items-center text-sm text-text-muted transition-brand hover:text-accent"
                  >
                    {t(item.labelKey)}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          {visibleSocials.length > 0 ? (
            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs tracking-[0.08em] text-text-muted uppercase">
                {t('footer.socialsLabel')}
              </p>
              <ul className="flex flex-wrap gap-3 md:flex-col md:gap-1.5">
                {visibleSocials.map((social) => {
                  const isExternal = social.href.startsWith('http');

                  return (
                    <li key={social.id}>
                      {isExternal ? (
                        <ExternalLink href={social.href} className="text-sm font-medium">
                          {social.label}
                        </ExternalLink>
                      ) : (
                        <a
                          href={social.href}
                          className="text-sm font-medium text-text-muted transition-brand hover:text-accent"
                        >
                          {social.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-6">
          <p className="text-sm text-text-muted">{t('footer.copyright')}</p>
          <Link
            to="/privacy"
            className="inline-flex min-h-9 items-center text-sm text-text-muted transition-brand hover:text-accent"
          >
            {t('footer.privacy')}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
