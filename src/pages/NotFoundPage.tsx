import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common';

/** Page 404 personnalisée, rendue dans le layout global. */
export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col justify-center gap-6 py-section">
      <p className="font-mono text-sm tracking-[0.2em] text-accent uppercase">404</p>
      <h1 className="font-display text-4xl text-text">{t('notFound.title')}</h1>
      <p className="max-w-prose text-base text-text-muted">{t('notFound.description')}</p>
      <Link
        to="/"
        className="inline-flex min-h-11 w-fit items-center rounded-sm bg-accent px-5 text-sm font-medium text-on-accent transition-brand hover:bg-accent-hover"
      >
        {t('notFound.backHome')}
      </Link>
    </Container>
  );
}
