import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme, type ThemeMode } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';

interface ThemeOption {
  mode: ThemeMode;
  labelKey: string;
  icon: LucideIcon;
}

const options: readonly ThemeOption[] = [
  { mode: 'light', labelKey: 'theme.light', icon: Sun },
  { mode: 'dark', labelKey: 'theme.dark', icon: Moon },
  { mode: 'system', labelKey: 'theme.system', icon: Monitor },
];

export interface ThemeToggleProps {
  className?: string;
  /** Affiche uniquement les icônes (en-tête desktop compact). */
  compact?: boolean;
  /** `lg` garantit des cibles tactiles de 44 px (tiroir mobile). */
  size?: 'sm' | 'lg';
}

export function ThemeToggle({ className, compact = false, size = 'sm' }: ThemeToggleProps) {
  const { mode, setMode } = useTheme();
  const { t } = useTranslation();
  const isLarge = size === 'lg';

  return (
    <div
      role="group"
      aria-label={t('theme.label')}
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border border-border bg-surface p-1',
        className,
      )}
    >
      {options.map(({ mode: optionMode, labelKey, icon: OptionIcon }) => {
        const isActive = mode === optionMode;

        return (
          <button
            key={optionMode}
            type="button"
            aria-pressed={isActive}
            aria-label={t(labelKey)}
            title={compact ? t(labelKey) : undefined}
            onClick={() => {
              setMode(optionMode);
            }}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-sm font-mono text-xs transition-brand',
              isLarge ? 'h-11 flex-1 px-3' : 'h-8 px-2.5',
              compact && (isLarge ? 'w-11 flex-none px-0' : 'h-9 w-9 px-0'),
              isActive
                ? 'bg-accent-soft text-accent'
                : 'text-text-muted hover:bg-surface-elevated hover:text-text',
            )}
          >
            <OptionIcon className="h-4 w-4" aria-hidden="true" />
            {compact ? null : <span>{t(labelKey)}</span>}
          </button>
        );
      })}
    </div>
  );
}
