import { ArrowRight, Code2, FolderGit2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Card, ExternalLink, Icon, Tag } from '@/components/common';
import type { ProjectItem, ProjectsContent } from '@/content/types';
import { cn } from '@/lib/cn';

export interface ProjectCardProps {
  project: ProjectItem;
  statuses: ProjectsContent['statuses'];
  labels: ProjectsContent['labels'];
  layout?: 'grid' | 'alternating';
  reverse?: boolean;
}

export function ProjectCard({
  project,
  statuses,
  labels,
  layout = 'grid',
  reverse = false,
}: ProjectCardProps) {
  const statusVariant = project.status === 'live' ? 'accent' : 'neutral';
  const statusText = project.statusLabel ?? statuses[project.status];
  const isAlternating = layout === 'alternating';

  return (
    <Card
      as="article"
      padded={false}
      className={cn('flex h-full flex-col overflow-hidden', isAlternating && 'grid lg:grid-cols-2')}
    >
      <div
        className={cn(
          'relative aspect-[16/9] border-b border-border bg-bg',
          isAlternating && 'lg:aspect-auto lg:min-h-[19rem] lg:border-b-0',
          isAlternating && (reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'),
        )}
      >
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2.5 px-6 py-10 text-center">
            <span className="grid h-10 w-10 place-items-center rounded-sm border border-border bg-surface text-accent">
              <Icon icon={Layers} size="md" />
            </span>
            <span className="font-mono text-xs text-text-muted">{labels.imagePlaceholder}</span>
          </div>
        )}

        {project.featured ? (
          <div className="absolute top-3 right-3">
            <Badge variant="accent">{labels.featured}</Badge>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col justify-between gap-6 p-6',
          isAlternating && 'sm:p-8',
          isAlternating && reverse && 'lg:order-1',
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.1em] text-accent uppercase">
              {project.categoryLabel}
            </span>
            <Badge variant={statusVariant}>{statusText}</Badge>
          </div>

          <h3 className="font-display text-xl font-semibold text-text sm:text-2xl">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-text-muted sm:text-base">{project.summary}</p>

          {project.note ? (
            <p className="rounded-sm border border-dashed border-accent-border bg-accent-soft/50 px-3 py-2 font-mono text-xs leading-relaxed text-text-muted">
              {project.note}
            </p>
          ) : null}

          {project.technologies.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          ) : (
            <p className="pt-1 font-mono text-xs text-text-muted">
              {labels.technologiesPlaceholder}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent transition-brand hover:text-accent-hover"
          >
            <span>{labels.details}</span>
            <Icon icon={ArrowRight} size="sm" />
          </Link>

          {project.githubUrl || project.demoUrl ? (
            <div className="flex flex-wrap items-center gap-4">
              {project.githubUrl ? (
                <ExternalLink
                  href={project.githubUrl}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium"
                >
                  <Icon icon={FolderGit2} size="sm" />
                  <span>{labels.github}</span>
                </ExternalLink>
              ) : null}

              {project.demoUrl ? (
                <ExternalLink
                  href={project.demoUrl}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium"
                >
                  <Icon icon={Code2} size="sm" />
                  <span>{labels.demo}</span>
                </ExternalLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
