import { Copy } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button, Container } from '@/components/common';
import { useToast } from '@/components/feedback';
import { NAV_ITEMS } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { copyText } from '@/lib/clipboard';
import { SectionLink } from './SectionLink';

/** Pied de page global : navigation secondaire, contact et mentions. */
export function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { notify } = useToast();
  const year = new Date().getFullYear();
  const email = siteConfig.contact.email;

  const handleCopyEmail = () => {
    void copyText(email).then((succeeded) => {
      notify({
        title: succeeded ? t('footer.emailCopied') : t('footer.emailCopyError.title'),
        description: succeeded ? email : t('footer.emailCopyError.description'),
        variant: succeeded ? 'success' : 'error',
      });
    });
  };

  return (
    <footer className="border-t border-border bg-surface">
      <Container size="wide" className="flex flex-col gap-10 py-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-9 w-9 place-items-center rounded-sm border border-accent-border bg-accent-soft font-display text-sm font-semibold tracking-[0.06em] text-accent"
                aria-hidden="true"
              >
                AB
              </span>
              <span className="font-display text-base font-semibold text-text">
                {siteConfig.shortName}
              </span>
            </div>
            <p className="max-w-sm text-sm text-text-muted">{siteConfig.role[language]}</p>
            <p className="text-sm text-text-muted">
              {siteConfig.location.city}, {siteConfig.location.country[language]}
            </p>
          </div>

          <nav aria-label={t('a11y.footerNavigation')}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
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
        </div>

        <div className="flex flex-col gap-5 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="text-sm font-medium text-text transition-brand hover:text-accent"
            >
              {email}
            </a>
            <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
              <span className="inline-flex items-center gap-2">
                <Copy className="h-4 w-4" aria-hidden="true" />
                {t('footer.copyEmail')}
              </span>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to="/privacy"
              className="inline-flex min-h-9 items-center text-sm text-text-muted transition-brand hover:text-accent"
            >
              {t('footer.privacy')}
            </Link>
            <p className="text-sm text-text-muted">
              {t('footer.copyright', { year, name: siteConfig.shortName })}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
