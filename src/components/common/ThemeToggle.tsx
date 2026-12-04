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
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { mode, setMode } = useTheme();
  const { t } = useTranslation();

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
            onClick={() => {
              setMode(optionMode);
            }}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-sm px-2.5 font-mono text-xs transition-brand',
              isActive
                ? 'bg-accent-soft text-accent'
                : 'text-text-muted hover:bg-surface-elevated hover:text-text',
            )}
          >
            <OptionIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t(labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
