import { Download } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { cvAvailability } from 'virtual:cv-availability';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';
import { Button, type ButtonSize } from './Button';
import { Icon } from './Icon';

export interface CvDownloadButtonsProps {
  size?: ButtonSize;
  fullWidthOnMobile?: boolean;
  className?: string;
}

interface CvLocaleConfig {
  locale: 'fr' | 'en';
  filename: string;
  downloadLabelKey: 'cv.downloadFr' | 'cv.downloadEn';
  downloadAriaKey: 'cv.downloadAriaFr' | 'cv.downloadAriaEn';
  unavailableLabelKey: 'cv.unavailableFr' | 'cv.unavailableEn';
  unavailableAriaKey: 'cv.unavailableAriaFr' | 'cv.unavailableAriaEn';
}

const CV_ENTRIES: readonly CvLocaleConfig[] = [
  {
    locale: 'fr',
    filename: 'cv-armel-bossoukpo-fr.pdf',
    downloadLabelKey: 'cv.downloadFr',
    downloadAriaKey: 'cv.downloadAriaFr',
    unavailableLabelKey: 'cv.unavailableFr',
    unavailableAriaKey: 'cv.unavailableAriaFr',
  },
  {
    locale: 'en',
    filename: 'cv-armel-bossoukpo-en.pdf',
    downloadLabelKey: 'cv.downloadEn',
    downloadAriaKey: 'cv.downloadAriaEn',
    unavailableLabelKey: 'cv.unavailableEn',
    unavailableAriaKey: 'cv.unavailableAriaEn',
  },
];

const linkSizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

function resolvePublicAssetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${normalized}`;
}

/**
 * Boutons de téléchargement des CV FR et EN partagés entre le Hero et Contact.
 * L'état actif/désactivé est déterminé au build selon l'existence réelle des PDF.
 */
export function CvDownloadButtons({
  size = 'md',
  fullWidthOnMobile = false,
  className,
}: CvDownloadButtonsProps) {
  const { t } = useTranslation();
  const explanationId = useId();

  if (!siteConfig.displayFlags.showCvDownload) {
    return null;
  }

  const frAvailable = cvAvailability.fr;
  const enAvailable = cvAvailability.en;
  const hasMissingFile = !frAvailable || !enAvailable;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div
        role="group"
        aria-label={t('cv.groupLabel')}
        className="flex flex-wrap items-center gap-2.5"
      >
        {CV_ENTRIES.map((entry) => {
          const available = cvAvailability[entry.locale];

          if (available) {
            return (
              <a
                key={entry.locale}
                href={resolvePublicAssetUrl(siteConfig.cvPaths[entry.locale])}
                download={entry.filename}
                aria-label={t(entry.downloadAriaKey)}
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface font-medium text-text transition-brand hover:border-accent hover:text-accent',
                  linkSizes[size],
                  fullWidthOnMobile && 'w-full sm:w-auto',
                )}
              >
                <Icon icon={Download} size="sm" />
                <span>{t(entry.downloadLabelKey)}</span>
              </a>
            );
          }

          return (
            <Button
              key={entry.locale}
              size={size}
              variant="secondary"
              disabled
              aria-label={t(entry.unavailableAriaKey)}
              aria-describedby={explanationId}
              className={cn(fullWidthOnMobile && 'w-full sm:w-auto')}
            >
              <Icon icon={Download} size="sm" />
              <span>{t(entry.unavailableLabelKey)}</span>
            </Button>
          );
        })}
      </div>

      {hasMissingFile ? (
        <p id={explanationId} className="text-xs leading-relaxed text-text-muted">
          {!frAvailable && !enAvailable
            ? t('cv.unavailableExplanationAll')
            : t('cv.unavailableExplanationPartial')}
        </p>
      ) : null}
    </div>
  );
}
