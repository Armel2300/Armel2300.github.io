import { ArrowRight, ChevronDown, GitBranch, Mail, Network } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Badge,
  Button,
  Card,
  Container,
  ExternalLink,
  Icon,
  LanguageSwitcher,
  SectionHeading,
  Tag,
  ThemeToggle,
} from '@/components/common';
import { useLanguage } from '@/hooks/useLanguage';
import { useTheme } from '@/hooks/useTheme';

/**
 * Page temporaire de démonstration du design system.
 * À SUPPRIMER À L'ÉTAPE 20.
 */
type ThemeName = 'dark' | 'light';

const typeScale = [
  { token: 'text-5xl', className: 'text-5xl' },
  { token: 'text-4xl', className: 'text-4xl' },
  { token: 'text-3xl', className: 'text-3xl' },
  { token: 'text-2xl', className: 'text-2xl' },
  { token: 'text-xl', className: 'text-xl' },
  { token: 'text-lg', className: 'text-lg' },
  { token: 'text-base', className: 'text-base' },
  { token: 'text-sm', className: 'text-sm' },
  { token: 'text-xs', className: 'text-xs uppercase' },
] as const;

const swatches = [
  { token: '--bg', className: 'bg-bg' },
  { token: '--surface', className: 'bg-surface' },
  { token: '--surface-elevated', className: 'bg-surface-elevated' },
  { token: '--accent', className: 'bg-accent' },
  { token: '--accent-soft', className: 'bg-accent-soft' },
] as const;

interface ShowcaseProps {
  /** Préfixe des identifiants d'ancrage, unique sur la page. */
  idPrefix: string;
  /** Thème forcé : utilisé pour les spécimens figés à comparer. */
  theme?: ThemeName;
}

function Showcase({ idPrefix, theme }: ShowcaseProps) {
  const { t } = useTranslation();
  const Heading = theme ? 'h2' : 'h1';
  const themeProps = theme ? { 'data-theme': theme } : {};

  return (
    <div {...themeProps} className="bg-bg text-text">
      <Container className="flex flex-col gap-16 py-section">
        <header className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
            {theme ? t('design.compare.fixedLabel') : t('design.header.eyebrow')}
          </p>
          <Heading className={theme ? 'font-display text-3xl' : 'font-display text-4xl'}>
            {theme ? t(`design.compare.${theme}`) : t('design.header.title')}
          </Heading>
          <p className="max-w-2xl text-base text-text-muted">
            {theme ? t('design.compare.notice') : t('design.header.description')}
          </p>
        </header>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-type`}>
          <SectionHeading
            eyebrow={t('design.sections.typography.eyebrow')}
            title={t('design.sections.typography.title')}
            description={t('design.sections.typography.description')}
            headingId={`${idPrefix}-type`}
          />
          <div className="flex flex-col gap-3">
            {typeScale.map((item) => (
              <div key={item.token} className="flex flex-wrap items-baseline gap-4">
                <span className="w-24 shrink-0 font-mono text-xs text-text-muted">
                  {item.token}
                </span>
                <span className={`${item.className} font-display`}>{t('design.typeSample')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-colors`}>
          <SectionHeading
            eyebrow={t('design.sections.colors.eyebrow')}
            title={t('design.sections.colors.title')}
            description={t('design.sections.colors.description')}
            headingId={`${idPrefix}-colors`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {swatches.map((swatch) => (
              <div key={swatch.token} className="flex flex-col gap-2">
                <div
                  className={`h-16 rounded-sm border border-border ${swatch.className}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-text-muted">{swatch.token}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-buttons`}>
          <SectionHeading
            eyebrow={t('design.sections.buttons.eyebrow')}
            title={t('design.sections.buttons.title')}
            description={t('design.sections.buttons.description')}
            headingId={`${idPrefix}-buttons`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button>{t('design.buttons.primary')}</Button>
            <Button variant="secondary">{t('design.buttons.secondary')}</Button>
            <Button variant="ghost">{t('design.buttons.ghost')}</Button>
            <Button disabled>{t('design.buttons.disabled')}</Button>
            <Button loading>{t('design.buttons.loading')}</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">{t('design.buttons.small')}</Button>
            <Button size="md">{t('design.buttons.medium')}</Button>
            <Button size="lg">{t('design.buttons.large')}</Button>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-labels`}>
          <SectionHeading
            eyebrow={t('design.sections.labels.eyebrow')}
            title={t('design.sections.labels.title')}
            description={t('design.sections.labels.description')}
            headingId={`${idPrefix}-labels`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{t('design.badges.neutral')}</Badge>
            <Badge variant="accent">{t('design.badges.accent')}</Badge>
            <Tag>React</Tag>
            <Tag>TypeScript</Tag>
            <Tag>{t('design.tags.networks')}</Tag>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-card`}>
          <SectionHeading
            eyebrow={t('design.sections.card.eyebrow')}
            title={t('design.sections.card.title')}
            description={t('design.sections.card.description')}
            headingId={`${idPrefix}-card`}
          />
          <Card className="flex max-w-xl flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl">{t('design.card.title')}</h3>
              <Badge variant="accent">{t('design.card.available')}</Badge>
            </div>
            <p className="text-sm text-text-muted">{t('design.card.body')}</p>
            <div className="flex flex-wrap gap-2">
              <Tag>Symfony</Tag>
              <Tag>PostgreSQL</Tag>
              <Tag>Docker</Tag>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="secondary" size="sm">
                {t('design.card.action')}
              </Button>
              <ExternalLink href="https://example.com">{t('design.card.external')}</ExternalLink>
            </div>
          </Card>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`${idPrefix}-icons`}>
          <SectionHeading
            eyebrow={t('design.sections.icons.eyebrow')}
            title={t('design.sections.icons.title')}
            description={t('design.sections.icons.description')}
            headingId={`${idPrefix}-icons`}
          />
          <div className="flex flex-wrap items-center gap-6">
            <Icon icon={GitBranch} size="sm" />
            <Icon icon={Mail} size="md" />
            <Icon icon={Network} size="lg" />
            <Icon
              icon={ArrowRight}
              size="md"
              label={t('design.icons.arrow')}
              className="text-accent"
            />
          </div>
        </section>
      </Container>
    </div>
  );
}

export function DesignPage() {
  const { mode, resolvedTheme } = useTheme();
  const { language } = useLanguage();
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-bg text-text">
      <div className="sticky top-0 z-20 border-b border-border bg-surface">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="font-mono text-xs tracking-[0.14em] text-text-muted uppercase">
            {t('design.status.mode')} : {t(`theme.${mode}`)} · {t('design.status.theme')} :{' '}
            {t(`theme.${resolvedTheme}`)} · {t('design.status.language')} :{' '}
            {t(`language.${language}`)}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </Container>
      </div>

      <Showcase idPrefix="live" />

      <details className="group border-t border-border bg-surface">
        <summary className="mx-auto flex w-full max-w-6xl cursor-pointer list-none select-none items-center gap-3 px-gutter py-4 [&::-webkit-details-marker]:hidden">
          <ChevronDown
            className="h-4 w-4 shrink-0 text-text-muted transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
          <span className="font-medium text-text">{t('design.compare.summary')}</span>
        </summary>
        <div className="border-t border-border">
          <Showcase idPrefix="fixed-dark" theme="dark" />
          <Showcase idPrefix="fixed-light" theme="light" />
        </div>
      </details>
    </main>
  );
}
