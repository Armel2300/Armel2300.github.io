import { m, useReducedMotion } from 'framer-motion';
import { FolderSearch, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Button, Container, Icon, SectionHeading } from '@/components/common';
import { getProjectsContent } from '@/content';
import type { ProjectCategoryId } from '@/content/types';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/cn';

type ProjectFilter = 'all' | ProjectCategoryId;

const EASE_STANDARD = [0.2, 0.8, 0.2, 1] as const;

/**
 * Section Projets : liste filtrable par catégorie sur la page d'accueil,
 * état vide explicite, liens conditionnels et emplacement « Prochains projets ».
 */
export function Projects() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const content = getProjectsContent(language);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const filteredItems =
    activeFilter === 'all'
      ? content.items
      : content.items.filter((item) => item.category === activeFilter);

  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="border-b border-border py-section"
    >
      <Container size="wide" className="flex flex-col gap-10">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_STANDARD }}
        >
          <SectionHeading
            headingId="projets-title"
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </m.div>

        <div
          role="group"
          aria-label={content.filterLabel}
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={activeFilter === 'all'}
            onClick={() => {
              setActiveFilter('all');
            }}
            className={cn(
              'inline-flex min-h-10 items-center rounded-sm border px-3.5 font-mono text-xs transition-brand',
              activeFilter === 'all'
                ? 'border-accent-border bg-accent-soft text-accent'
                : 'border-border bg-surface text-text-muted hover:border-border-strong hover:text-text',
            )}
          >
            {content.allFilterLabel}
          </button>

          {content.categories.map((category) => {
            const isSelected = activeFilter === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveFilter(category.id);
                }}
                className={cn(
                  'inline-flex min-h-10 items-center rounded-sm border px-3.5 font-mono text-xs transition-brand',
                  isSelected
                    ? 'border-accent-border bg-accent-soft text-accent'
                    : 'border-border bg-surface text-text-muted hover:border-border-strong hover:text-text',
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {filteredItems.length > 0 ? (
          <ul className="flex flex-col gap-8">
            {filteredItems.map((project, index) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  statuses={content.statuses}
                  labels={content.labels}
                  layout="alternating"
                  reverse={index % 2 === 1}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-md border border-border bg-surface px-6 py-12 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-sm border border-border bg-bg text-accent">
              <Icon icon={FolderSearch} size="md" />
            </span>
            <div className="flex max-w-md flex-col gap-1.5">
              <h3 className="font-display text-xl font-semibold text-text">
                {content.labels.emptyTitle}
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                {content.labels.emptyDescription}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setActiveFilter('all');
              }}
            >
              {content.labels.resetFilter}
            </Button>
          </div>
        )}

        <aside
          aria-labelledby="upcoming-projects-title"
          className="flex flex-col gap-3 rounded-md border border-dashed border-accent-border bg-surface/60 p-6 sm:p-8"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-accent uppercase">
            <Icon icon={Sparkles} size="sm" />
            <span>{content.upcoming.eyebrow}</span>
          </p>
          <h3
            id="upcoming-projects-title"
            className="font-display text-2xl font-semibold text-text"
          >
            {content.upcoming.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
            {content.upcoming.description}
          </p>
          <p className="font-mono text-xs text-text-muted">{content.upcoming.placeholder}</p>
        </aside>
      </Container>
    </section>
  );
}
