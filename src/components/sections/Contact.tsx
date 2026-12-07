import { m, useReducedMotion } from 'framer-motion';
import { Briefcase, Copy, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Card,
  Container,
  CvDownloadButtons,
  ExternalLink,
  Icon,
  SectionHeading,
} from '@/components/common';
import { useToast } from '@/components/feedback';
import { ContactForm } from '@/components/forms/ContactForm';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { copyText } from '@/lib/clipboard';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

function isConfiguredHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.length > 0 && !trimmed.includes('[À COMPLÉTER') && !trimmed.includes('[TO FILL IN')
  );
}

/**
 * Section Contact : coordonnées à gauche (e-mail, WhatsApp Bénin/Russie, LinkedIn,
 * localisation, CV sans numéro en clair) et formulaire EmailJS à droite.
 */
export function Contact() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { notify } = useToast();
  const reduceMotion = useReducedMotion();

  const email = siteConfig.contact.email;
  const linkedInSocial = siteConfig.socials.find(
    (social) => social.id === 'linkedin' && social.enabled && isConfiguredHref(social.href),
  );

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
    <section id="contact" aria-labelledby="contact-title" className="py-section">
      <Container size="wide" className="flex flex-col gap-12">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
        >
          <SectionHeading
            headingId="contact-title"
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            description={t('contact.description')}
          />
        </m.div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
          <Card className="flex flex-col gap-6">
            <h3 className="border-b border-border pb-4 font-display text-lg font-semibold text-text">
              {t('contact.info.title')}
            </h3>

            <dl className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-text-muted uppercase">
                  <span className="text-accent">
                    <Icon icon={Mail} size="sm" />
                  </span>
                  <span>{t('contact.info.emailLabel')}</span>
                </dt>
                <dd className="flex flex-wrap items-center gap-2 pl-6">
                  <a
                    href={`mailto:${email}`}
                    className="text-sm font-medium break-all text-text transition-brand hover:text-accent"
                  >
                    {email}
                  </a>
                  <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
                    <Icon icon={Copy} size="sm" />
                    <span>{t('contact.info.copyEmail')}</span>
                  </Button>
                </dd>
              </div>

              <div className="flex flex-col gap-1">
                <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-text-muted uppercase">
                  <span className="text-accent">
                    <Icon icon={MapPin} size="sm" />
                  </span>
                  <span>{t('contact.info.locationLabel')}</span>
                </dt>
                <dd className="pl-6 text-sm font-medium text-text">
                  {siteConfig.location.city}, {siteConfig.location.country[language]}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2.5 border-t border-border pt-5">
              <a
                href={`mailto:${email}`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-bg px-4 text-sm font-medium text-text transition-brand hover:border-accent hover:text-accent"
              >
                <Icon icon={Mail} size="sm" />
                <span>{t('contact.info.directEmailCta')}</span>
              </a>

              {isConfiguredHref(siteConfig.contact.whatsappBenin) ? (
                <ExternalLink
                  href={siteConfig.contact.whatsappBenin}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-bg px-4 text-sm font-medium text-text no-underline transition-brand hover:border-accent hover:text-accent"
                >
                  <Icon icon={MessageCircle} size="sm" />
                  <span>{t('contact.info.whatsappBenin')}</span>
                </ExternalLink>
              ) : null}

              {isConfiguredHref(siteConfig.contact.whatsappRussia) ? (
                <ExternalLink
                  href={siteConfig.contact.whatsappRussia}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-bg px-4 text-sm font-medium text-text no-underline transition-brand hover:border-accent hover:text-accent"
                >
                  <Icon icon={MessageCircle} size="sm" />
                  <span>{t('contact.info.whatsappRussia')}</span>
                </ExternalLink>
              ) : null}

              {linkedInSocial ? (
                <ExternalLink
                  href={linkedInSocial.href}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-strong bg-bg px-4 text-sm font-medium text-text no-underline transition-brand hover:border-accent hover:text-accent"
                >
                  <Icon icon={Briefcase} size="sm" />
                  <span>{linkedInSocial.label}</span>
                </ExternalLink>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 border-t border-border pt-5">
              <h4 className="font-mono text-xs tracking-[0.08em] text-text-muted uppercase">
                {t('cv.heading')}
              </h4>
              <CvDownloadButtons size="sm" />
            </div>
          </Card>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
