import { m, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, Container, Icon, SectionHeading } from '@/components/common';
import { SKILL_GROUPS } from '@/data/skills';
import { useLanguage } from '@/hooks/useLanguage';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

/**
 * Section Compétences : groupes thématiques avec icônes de technologies,
 * sans pourcentage, sans jauge et sans statut.
 */
export function Skills() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="competences"
      aria-labelledby="competences-title"
      className="border-b border-border py-section"
    >
      <Container size="wide" className="flex flex-col gap-12">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
        >
          <SectionHeading
            headingId="competences-title"
            eyebrow={t('skills.eyebrow')}
            title={t('skills.title')}
          />
        </m.div>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <Card key={group.id} as="section" className="flex flex-col gap-5">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-accent-border bg-accent-soft text-accent">
                  <Icon icon={group.icon} size="sm" />
                </span>
                <h3 className="font-display text-xl font-semibold text-text">
                  {group.label[language]}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item.id}
                    className="inline-flex items-center gap-2 rounded-sm border border-border bg-bg px-3 py-2 text-sm font-medium text-text"
                  >
                    <span className="text-accent">
                      <Icon icon={item.icon} size="sm" />
                    </span>
                    <span>{item.name[language]}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
