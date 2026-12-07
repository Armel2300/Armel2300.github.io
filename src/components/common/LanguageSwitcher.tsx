import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/cn';

const LANGUAGES = ['fr', 'en'] as const;

export interface LanguageSwitcherProps {
  className?: string;
  /** `lg` garantit des cibles tactiles de 44 px (tiroir mobile). */
  size?: 'sm' | 'lg';
}

export function LanguageSwitcher({ className, size = 'sm' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const isLarge = size === 'lg';

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border border-border bg-surface p-1',
        className,
      )}
    >
      {LANGUAGES.map((code) => {
        const isActive = language === code;

        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            aria-label={`${code.toUpperCase()} — ${t(`language.${code}`)}`}
            onClick={() => {
              void setLanguage(code);
            }}
            className={cn(
              'inline-flex items-center justify-center rounded-sm font-mono text-xs uppercase transition-brand',
              isLarge ? 'h-11 min-w-11 flex-1 px-3' : 'h-9 min-w-9 px-2.5',
              isActive
                ? 'bg-accent-soft text-accent'
                : 'text-text-muted hover:bg-surface-elevated hover:text-text',
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
