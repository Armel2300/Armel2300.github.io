import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import fr from './locales/fr.json';

export type Language = 'fr' | 'en';

export const SUPPORTED_LANGUAGES: readonly Language[] = ['fr', 'en'];

export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

const FALLBACK_LANGUAGE: Language = 'en';

/**
 * Normalise `fr-FR`, `fr`, `EN_us`… en langue supportée, sinon `null`.
 */
export function normalizeLanguage(value: string | null | undefined): Language | null {
  if (!value) {
    return null;
  }

  const base = value.toLowerCase().split('-')[0];

  return base === 'fr' || base === 'en' ? base : null;
}

/**
 * Ordre de priorité : paramètre URL `?lang=`, choix manuel persisté, puis langue du navigateur.
 * Première visite : français si `navigator.language` commence par « fr », sinon anglais.
 */
function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return FALLBACK_LANGUAGE;
  }

  try {
    const queryLang = normalizeLanguage(new URLSearchParams(window.location.search).get('lang'));
    if (queryLang) {
      return queryLang;
    }
  } catch {
    // Paramètres d'URL indisponibles.
  }

  let stored: string | null;

  try {
    stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    stored = null;
  }

  const persisted = normalizeLanguage(stored);
  if (persisted) {
    return persisted;
  }

  if (typeof navigator === 'undefined') {
    return FALLBACK_LANGUAGE;
  }

  return normalizeLanguage(navigator.language) ?? FALLBACK_LANGUAGE;
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
    },
    lng: detectInitialLanguage(),
    fallbackLng: FALLBACK_LANGUAGE,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    load: 'languageOnly',
    // Ressources intégrées : initialisation synchrone, aucun flash de clés.
    initAsync: false,
    interpolation: {
      escapeValue: false,
    },
  })
  .catch((error: unknown) => {
    console.error('Échec de l’initialisation i18n', error);
  });

if (typeof document !== 'undefined') {
  document.documentElement.lang = normalizeLanguage(i18n.language) ?? FALLBACK_LANGUAGE;

  i18n.on('languageChanged', (language: string) => {
    document.documentElement.lang = normalizeLanguage(language) ?? FALLBACK_LANGUAGE;
  });
}

export default i18n;
