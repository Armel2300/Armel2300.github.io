import { m, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Badge, Card, Container, Icon, SectionHeading, Tag } from '@/components/common';
import { getParcoursContent } from '@/content';
import { useLanguage } from '@/hooks/useLanguage';

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

/**
 * Section Parcours : deux colonnes — timelines Expérience et Formation à gauche,
 * encadré en pointillés « Formation en cours » à droite.
 */
export function Parcours() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const content = getParcoursContent(language);

  return (
    <section
      id="parcours"
      aria-labelledby="parcours-title"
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
            headingId="parcours-title"
            eyebrow={content.eyebrow}
            title={content.title}
          />
        </m.div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold text-text">
                <span className="text-accent">
                  <Icon icon={Briefcase} size="sm" />
                </span>
                <span>{content.experienceTitle}</span>
              </h3>

              <ol className="relative ml-2 flex flex-col gap-6 border-l border-border pl-6 sm:ml-3 sm:pl-8">
                {content.experiences.map((exp, index) => {
                  const isFirst = index === 0;

                  return (
                    <li key={exp.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-[31px] grid h-3.5 w-3.5 place-items-center rounded-full border border-accent bg-bg sm:-left-[39px]"
                      >
                        {isFirst ? <span className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                      </span>

                      <Card as="article" className="flex flex-col gap-4 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                          <span className="font-mono text-xs font-medium tracking-[0.1em] text-accent uppercase">
                            {exp.organization}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                            <Icon icon={Calendar} size="sm" />
                            <span>{exp.period}</span>
                          </span>
                          {exp.location ? (
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                              <Icon icon={MapPin} size="sm" />
                              <span>{exp.location}</span>
                            </span>
                          ) : null}
                        </div>

                        <h4 className="font-display text-lg font-semibold text-text sm:text-xl">
                          {exp.role}
                        </h4>

                        <ul className="flex flex-col gap-1.5">
                          {exp.items.map((bullet) => (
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
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-col gap-3 pt-2">
                <h4 className="font-mono text-xs tracking-[0.12em] text-text-muted uppercase">
                  {content.transferableTitle}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {content.transferableItems.map((skill) => (
                    <li key={skill}>
                      <Tag>{skill}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-6 border-t border-border pt-10">
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold text-text">
                <span className="text-accent">
                  <Icon icon={GraduationCap} size="sm" />
                </span>
                <span>{content.educationTitle}</span>
              </h3>

              <ol className="relative ml-2 flex flex-col gap-6 border-l border-border pl-6 sm:ml-3 sm:pl-8">
                {content.educations.map((edu, index) => {
                  const isFirst = index === 0;

                  return (
                    <li key={edu.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-[31px] grid h-3.5 w-3.5 place-items-center rounded-full border border-accent bg-bg sm:-left-[39px]"
                      >
                        {isFirst ? <span className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                      </span>

                      <Card as="article" className="flex flex-col gap-2.5 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                            <Icon icon={Calendar} size="sm" />
                            <span>{edu.period}</span>
                          </span>
                          {edu.note ? <Badge variant="neutral">{edu.note}</Badge> : null}
                        </div>

                        <h4 className="font-display text-lg font-semibold text-text sm:text-xl">
                          {edu.degree}
                        </h4>

                        <p className="text-sm text-text-muted">{edu.institution}</p>
                      </Card>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <aside
            aria-labelledby="ongoing-training-title"
            className="rounded-md border border-dashed border-accent-border bg-surface p-6 shadow-soft lg:sticky lg:top-[calc(var(--header-height)+2rem)]"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-accent-border bg-accent-soft text-accent">
                  <Icon icon={Sparkles} size="sm" />
                </span>
                <h3
                  id="ongoing-training-title"
                  className="font-display text-xl font-semibold text-text"
                >
                  {content.ongoing.title}
                </h3>
              </div>

              <ul className="flex flex-col gap-5">
                {content.ongoing.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-2 rounded-sm border border-border bg-bg p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="accent">{item.status}</Badge>
                    </div>
                    <h4 className="font-display text-base font-semibold text-text">{item.title}</h4>
                    <p className="text-xs text-text-muted">{item.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
