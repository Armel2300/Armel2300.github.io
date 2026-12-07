import { m, useReducedMotion } from 'framer-motion';
import { Award, Building2, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card, Container, ExternalLink, Icon, SectionHeading } from '@/components/common';
import { CERTIFICATIONS } from '@/data/certifications';
import { useLanguage } from '@/hooks/useLanguage';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

/**
 * Section Certifications : cartes avec image du badge en haut (cadre propre si absent),
 * catégorie, titre, organisme, date et lien « Vérifier sur Credly » conditionnel.
 */
export function Certifications() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="border-b border-border py-section"
    >
      <Container size="wide" className="flex flex-col gap-12">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
        >
          <SectionHeading
            headingId="certifications-title"
            eyebrow={t('certifications.eyebrow')}
            title={t('certifications.title')}
          />
        </m.div>

        <ul className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.id} className="flex">
              <Card as="article" padded={false} className="flex w-full flex-col overflow-hidden">
                <div className="flex aspect-[16/9] items-center justify-center border-b border-border bg-bg p-6">
                  {cert.badgeImage ? (
                    <img
                      src={cert.badgeImage.src}
                      alt={cert.badgeImage.alt[language]}
                      width={cert.badgeImage.width}
                      height={cert.badgeImage.height}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-center">
                      <span className="grid h-12 w-12 place-items-center rounded-sm border border-accent-border bg-accent-soft text-accent">
                        <Icon icon={Award} size="md" />
                      </span>
                      <span className="font-mono text-xs text-text-muted">
                        {cert.badgePlaceholder[language]}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                      {cert.category[language]}
                    </span>

                    <h3 className="font-display text-xl font-semibold text-text">
                      {cert.title[language]}
                    </h3>

                    <div className="flex flex-col gap-1.5 text-sm text-text-muted">
                      <p className="inline-flex items-center gap-2">
                        <Icon icon={Building2} size="sm" />
                        <span>{cert.issuer[language]}</span>
                      </p>
                      <p className="inline-flex items-center gap-2 font-mono text-xs">
                        <Icon icon={Calendar} size="sm" />
                        <span>
                          {t('certifications.dateLabel')} : {cert.issueDate[language]}
                        </span>
                      </p>
                    </div>
                  </div>

                  {cert.credlyUrl ? (
                    <div className="border-t border-border pt-4">
                      <ExternalLink
                        href={cert.credlyUrl}
                        className="inline-flex min-h-10 items-center text-sm font-medium"
                      >
                        {t('certifications.verifyCredly')}
                      </ExternalLink>
                    </div>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
