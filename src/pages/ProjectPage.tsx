import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Container } from '@/components/common';

/** Fiche projet provisoire : le contenu détaillé arrive aux étapes suivantes. */
export function ProjectPage() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col justify-center gap-6 py-section">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
        {t('pages.project.eyebrow')}
      </p>
      <h1 className="font-display text-4xl text-text">{slug}</h1>
      <p className="max-w-prose text-base text-text-muted">{t('pages.project.placeholder')}</p>
      <Link
        to="/"
        className="inline-flex min-h-11 w-fit items-center text-sm font-medium text-accent transition-brand hover:text-accent-hover"
      >
        {t('pages.project.back')}
      </Link>
    </Container>
  );
}
