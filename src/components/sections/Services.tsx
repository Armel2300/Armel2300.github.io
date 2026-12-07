import { m, useReducedMotion } from 'framer-motion';
import {
  Globe,
  Layers,
  Megaphone,
  Network,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { Card, Container, Icon, SectionHeading } from '@/components/common';
import { getServicesContent } from '@/content';
import type { ServiceItem } from '@/content/types';
import { useLanguage } from '@/hooks/useLanguage';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

const SERVICE_ICONS: Record<ServiceItem['id'], LucideIcon> = {
  websites: Globe,
  'web-apps': Layers,
  mobile: Smartphone,
  automation: Workflow,
  networks: Network,
  marketing: Megaphone,
};

/**
 * Section Prestations : cartes en deux colonnes avec icône carrée,
 * titre, filet de séparation et puces.
 */
export function Services() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const content = getServicesContent(language);

  return (
    <section
      id="prestations"
      aria-labelledby="prestations-title"
      className="border-b border-border bg-surface py-section"
    >
      <Container size="wide" className="flex flex-col gap-12">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
        >
          <SectionHeading
            headingId="prestations-title"
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </m.div>

        <div className="grid gap-6 md:grid-cols-2">
          {content.items.map((service) => {
            const ServiceIcon = SERVICE_ICONS[service.id];

            return (
              <Card key={service.id} as="article" className="flex flex-col gap-5">
                <div className="flex items-center gap-3.5 border-b border-border pb-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-accent-border bg-accent-soft text-accent">
                    <Icon icon={ServiceIcon} size="sm" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-text">{service.title}</h3>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
