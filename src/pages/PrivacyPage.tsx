import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';

/** Page provisoire : le contenu juridique réel reste à fournir. */
export function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col justify-center gap-6 py-section">
      <h1 className="font-display text-4xl text-text">{t('pages.privacy.title')}</h1>
      <p className="max-w-prose text-base text-text-muted">{t('pages.privacy.placeholder')}</p>
    </Container>
  );
}
