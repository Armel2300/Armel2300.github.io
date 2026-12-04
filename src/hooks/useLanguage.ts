import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGE_STORAGE_KEY, normalizeLanguage, type Language } from '@/i18n';

function persistLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Stockage indisponible : la langue reste active pour la session.
  }
}

export function useLanguage() {
  const { i18n } = useTranslation();

  const language: Language =
    normalizeLanguage(i18n.resolvedLanguage) ?? normalizeLanguage(i18n.language) ?? 'en';

  const setLanguage = useCallback(
    async (next: Language) => {
      await i18n.changeLanguage(next);
      persistLanguage(next);
    },
    [i18n],
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return { language, setLanguage };
}
