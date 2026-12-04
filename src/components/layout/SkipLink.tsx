import { useTranslation } from 'react-i18next';

/**
 * Premier élément focusable de la page : permet de sauter l'en-tête.
 * Masqué visuellement tant qu'il n'a pas le focus.
 */
export function SkipLink() {
  const { t } = useTranslation();

  return (
    <a
      href="#main-content"
      className="sr-only rounded-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');

        if (main) {
          main.focus();
          window.history.replaceState(null, '', '#main-content');
        }
      }}
    >
      <span className="inline-flex min-h-11 items-center border border-accent-border bg-surface px-4 py-3 text-sm font-medium text-text shadow-soft">
        {t('a11y.skipToContent')}
      </span>
    </a>
  );
}
