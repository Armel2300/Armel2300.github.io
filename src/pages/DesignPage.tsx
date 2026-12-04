import { ArrowRight, GitBranch, Mail, Network } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Container,
  ExternalLink,
  Icon,
  SectionHeading,
  Tag,
} from '@/components/common';

/**
 * Page temporaire de démonstration du design system.
 * À SUPPRIMER À L'ÉTAPE 20.
 */
type ThemeName = 'dark' | 'light';

const typeScale = [
  { token: 'text-5xl', className: 'text-5xl', sample: 'Ingénierie logicielle' },
  { token: 'text-4xl', className: 'text-4xl', sample: 'Ingénierie logicielle' },
  { token: 'text-3xl', className: 'text-3xl', sample: 'Ingénierie logicielle' },
  { token: 'text-2xl', className: 'text-2xl', sample: 'Ingénierie logicielle' },
  { token: 'text-xl', className: 'text-xl', sample: 'Ingénierie logicielle' },
  { token: 'text-lg', className: 'text-lg', sample: 'Ingénierie logicielle' },
  { token: 'text-base', className: 'text-base', sample: 'Ingénierie logicielle' },
  { token: 'text-sm', className: 'text-sm', sample: 'Ingénierie logicielle' },
  { token: 'text-xs', className: 'text-xs', sample: 'INGÉNIERIE LOGICIELLE' },
] as const;

const swatches = [
  { token: '--bg', className: 'bg-bg' },
  { token: '--surface', className: 'bg-surface' },
  { token: '--surface-elevated', className: 'bg-surface-elevated' },
  { token: '--accent', className: 'bg-accent' },
  { token: '--accent-soft', className: 'bg-accent-soft' },
] as const;

function ThemeShowcase({ theme, title }: { theme: ThemeName; title: string }) {
  return (
    <div data-theme={theme} className="bg-bg text-text">
      <Container className="flex flex-col gap-16 py-section">
        <header className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
            Design system · {theme}
          </p>
          <h1 className="font-display text-4xl">{title}</h1>
          <p className="max-w-2xl text-base text-text-muted">
            Démonstration temporaire des composants communs dans le thème {theme}.
          </p>
        </header>

        <section className="flex flex-col gap-6" aria-labelledby={`type-${theme}`}>
          <SectionHeading
            eyebrow="Typographie"
            title="Échelle fluide"
            description="Titres en Space Grotesk, texte en Inter, étiquettes techniques en JetBrains Mono."
            headingId={`type-${theme}`}
          />
          <div className="flex flex-col gap-3">
            {typeScale.map((item) => (
              <div key={item.token} className="flex flex-wrap items-baseline gap-4">
                <span className="w-24 shrink-0 font-mono text-xs text-text-muted">
                  {item.token}
                </span>
                <span className={`${item.className} font-display`}>{item.sample}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`colors-${theme}`}>
          <SectionHeading
            eyebrow="Couleurs"
            title="Surfaces et accent unique"
            description="Une seule couleur d'accent, des surfaces neutres, aucune teinte décorative secondaire."
            headingId={`colors-${theme}`}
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

        <section className="flex flex-col gap-6" aria-labelledby={`buttons-${theme}`}>
          <SectionHeading
            eyebrow="Actions"
            title="Boutons"
            description="Variantes primaire, secondaire et fantôme, trois tailles, états désactivé et chargement."
            headingId={`buttons-${theme}`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button>Action primaire</Button>
            <Button variant="secondary">Secondaire</Button>
            <Button variant="ghost">Fantôme</Button>
            <Button disabled>Désactivé</Button>
            <Button loading>Chargement</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Petit</Button>
            <Button size="md">Moyen</Button>
            <Button size="lg">Grand</Button>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`labels-${theme}`}>
          <SectionHeading
            eyebrow="Étiquettes"
            title="Badges et tags"
            description="Badges pour les statuts, tags monospace pour les technologies."
            headingId={`labels-${theme}`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Neutre</Badge>
            <Badge variant="accent">Accent</Badge>
            <Tag>React</Tag>
            <Tag>TypeScript</Tag>
            <Tag>Réseaux</Tag>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`card-${theme}`}>
          <SectionHeading
            eyebrow="Contenance"
            title="Carte et lien externe"
            description="Une carte sobre, sans effet de verre ni halo, et un lien externe sécurisé."
            headingId={`card-${theme}`}
          />
          <Card className="flex max-w-xl flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl">Titre de carte</h3>
              <Badge variant="accent">Disponible</Badge>
            </div>
            <p className="text-sm text-text-muted">
              Contenu de démonstration. Les cartes réelles seront construites aux étapes suivantes
              avec les données du portfolio.
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag>Symfony</Tag>
              <Tag>PostgreSQL</Tag>
              <Tag>Docker</Tag>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="secondary" size="sm">
                Action
              </Button>
              <ExternalLink href="https://example.com">Lien externe</ExternalLink>
            </div>
          </Card>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby={`icons-${theme}`}>
          <SectionHeading
            eyebrow="Iconographie"
            title="Icônes"
            description="Enveloppe commune autour de Lucide, tailles cohérentes et support accessible."
            headingId={`icons-${theme}`}
          />
          <div className="flex flex-wrap items-center gap-6">
            <Icon icon={GitBranch} size="sm" />
            <Icon icon={Mail} size="md" />
            <Icon icon={Network} size="lg" />
            <Icon
              icon={ArrowRight}
              size="md"
              label="Flèche vers la droite"
              className="text-accent"
            />
          </div>
        </section>
      </Container>
    </div>
  );
}

export function DesignPage() {
  return (
    <main className="min-h-screen">
      <ThemeShowcase theme="dark" title="Thème sombre" />
      <ThemeShowcase theme="light" title="Thème clair" />
    </main>
  );
}
