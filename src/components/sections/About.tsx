import { m, useReducedMotion } from 'framer-motion';
import { Briefcase, Languages, MapPin, type LucideIcon } from 'lucide-react';
import { Container, Icon, SectionHeading, Tag } from '@/components/common';
import { getAboutContent } from '@/content';
import type { AboutInfoColumn } from '@/content/types';
import { useLanguage } from '@/hooks/useLanguage';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

const INFO_ICONS: Record<AboutInfoColumn['id'], LucideIcon> = {
  location: MapPin,
  languages: Languages,
  availability: Briefcase,
};

/**
 * Section À propos : titre à gauche, présentation et axes d'attention à droite,
 * puis ligne de trois informations avec icônes sous un filet.
 */
export function About() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const content = getAboutContent(language);

  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-title"
      className="border-b border-border py-section"
    >
      <Container size="wide" className="flex flex-col gap-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
          >
            <SectionHeading
              headingId="a-propos-title"
              eyebrow={content.eyebrow}
              title={content.title}
            />
          </m.div>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              {content.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-prose text-base leading-relaxed text-text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-xs tracking-[0.12em] text-text uppercase">
                  {content.focus.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {content.focus.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-mono text-xs tracking-[0.12em] text-text uppercase">
                  {content.qualities.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {content.qualities.items.map((quality) => (
                    <li key={quality}>
                      <Tag>{quality}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs tracking-[0.12em] text-text uppercase">
                {content.interests.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {content.interests.items.map((interest) => (
                  <li key={interest}>
                    <Tag>{interest}</Tag>
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-l-2 border-accent pl-4 text-base font-medium text-text">
              {content.closing}
            </p>
          </div>
        </div>

        <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {content.infoColumns.map((column) => {
            const ColumnIcon = INFO_ICONS[column.id];

            return (
              <div key={column.id} className="flex flex-col gap-1.5">
                <dt className="flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-text-muted uppercase">
                  <span className="text-accent">
                    <Icon icon={ColumnIcon} size="sm" />
                  </span>
                  <span>{column.label}</span>
                </dt>
                <dd className="pl-6 text-sm font-medium text-text">{column.value}</dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
