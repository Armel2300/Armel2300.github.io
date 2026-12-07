import { ArrowLeft, ArrowRight, ChevronRight, Code2, FolderGit2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Badge, Container, ExternalLink, Icon, Tag } from '@/components/common';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { SeoHead } from '@/components/seo/SeoHead';
import { seoConfig } from '@/config/seo';
import { getProjectsContent } from '@/content';
import type { ProjectItem } from '@/content/types';
import { useLanguage } from '@/hooks/useLanguage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function isPlaceholder(value: string): boolean {
  return value.startsWith('[À COMPLÉTER') || value.startsWith('[TO FILL IN');
}

interface DetailTextBlockProps {
  id: string;
  title: string;
  items?: readonly string[] | undefined;
  asList?: boolean;
}

function DetailTextBlock({ id, title, items, asList = false }: DetailTextBlockProps) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={id} className="flex flex-col gap-3 border-t border-border pt-8">
      <h2 id={id} className="font-display text-2xl font-semibold text-text">
        {title}
      </h2>

      {asList ? (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-base leading-relaxed text-text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((paragraph) => (
            <p key={paragraph} className="max-w-prose text-base leading-relaxed text-text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * Page détaillée d'un projet (/projects/:slug) : modèle réutilisable dont toute
 * section sans contenu reste masquée. Slug inconnu => page 404.
 */
export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const content = getProjectsContent(language);

  const projectIndex = content.items.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? content.items[projectIndex] : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  const pageTitle = seoConfig.titleTemplate.replace('%s', project.title);
  const pageDescription = isPlaceholder(project.summary)
    ? content.detailPage.metaDescriptionFallback.replace('{{title}}', project.title)
    : project.summary;

  const prevProject = projectIndex > 0 ? content.items[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex < content.items.length - 1 ? content.items[projectIndex + 1] : undefined;
  const details = project.details;
  const relatedProjects: ProjectItem[] = (details?.relatedSlugs ?? [])
    .map((relatedSlug) => content.items.find((item) => item.slug === relatedSlug))
    .filter((item): item is ProjectItem => item !== undefined && item.slug !== project.slug);

  const hasSummary = !isPlaceholder(project.summary);
  const hasCategory = !isPlaceholder(project.categoryLabel);
  const hasAnyDetailContent = Boolean(
    project.image ??
    (project.technologies.length > 0 ? true : undefined) ??
    (details?.context?.length ? true : undefined) ??
    (details?.problem?.length ? true : undefined) ??
    (details?.objectives?.length ? true : undefined) ??
    (details?.proposedSolution?.length ? true : undefined) ??
    (details?.keyFeatures?.length ? true : undefined) ??
    (details?.architectureOverview?.length ? true : undefined) ??
    (details?.personalContribution?.length ? true : undefined) ??
    (details?.challenges?.length ? true : undefined) ??
    (details?.results?.length ? true : undefined) ??
    (details?.lessonsLearned?.length ? true : undefined) ??
    (details?.screenshots?.length ? true : undefined) ??
    (relatedProjects.length > 0 ? true : undefined),
  );

  const { detailPage } = content;

  return (
    <article className="py-section">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        path={`/projects/${project.slug}`}
        language={language}
        type="article"
      />
      <Container size="default" className="flex flex-col gap-10">
        <nav aria-label={detailPage.breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-text-muted">
            <li>
              <Link to="/" className="transition-brand hover:text-accent">
                {detailPage.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon icon={ChevronRight} size="sm" />
            </li>
            <li>
              <Link to="/#projets" className="transition-brand hover:text-accent">
                {detailPage.breadcrumbProjects}
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon icon={ChevronRight} size="sm" />
            </li>
            <li aria-current="page" className="text-text">
              {project.title}
            </li>
          </ol>
        </nav>

        <header className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            {hasCategory ? (
              <span className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                {project.categoryLabel}
              </span>
            ) : null}
            <Badge variant={project.status === 'live' ? 'accent' : 'neutral'}>
              {project.statusLabel ?? content.statuses[project.status]}
            </Badge>
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl">
            {project.title}
          </h1>

          {hasSummary ? (
            <p className="max-w-prose text-lg leading-relaxed text-text-muted">{project.summary}</p>
          ) : null}

          {project.note ? (
            <p className="max-w-prose rounded-sm border border-dashed border-accent-border bg-accent-soft/50 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-text-muted">
              {project.note}
            </p>
          ) : null}

          {project.githubUrl || project.demoUrl ? (
            <div className="flex flex-wrap items-center gap-5 pt-1">
              {project.githubUrl ? (
                <ExternalLink
                  href={project.githubUrl}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium"
                >
                  <Icon icon={FolderGit2} size="sm" />
                  <span>{content.labels.github}</span>
                </ExternalLink>
              ) : null}

              {project.demoUrl ? (
                <ExternalLink
                  href={project.demoUrl}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium"
                >
                  <Icon icon={Code2} size="sm" />
                  <span>{content.labels.demo}</span>
                </ExternalLink>
              ) : null}
            </div>
          ) : null}
        </header>

        {project.image ? (
          <figure className="overflow-hidden rounded-md border border-border bg-surface">
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
            {project.image.caption ? (
              <figcaption className="border-t border-border px-4 py-3 font-mono text-xs text-text-muted">
                {project.image.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        {!hasAnyDetailContent ? (
          <p className="rounded-sm border border-dashed border-accent-border bg-accent-soft/40 px-4 py-3 font-mono text-xs leading-relaxed text-text-muted">
            {detailPage.pendingDetailsNotice}
          </p>
        ) : null}

        <DetailTextBlock
          id="project-context"
          title={detailPage.sections.context}
          items={details?.context}
        />

        <DetailTextBlock
          id="project-problem"
          title={detailPage.sections.problem}
          items={details?.problem}
        />

        <DetailTextBlock
          id="project-objectives"
          title={detailPage.sections.objectives}
          items={details?.objectives}
          asList
        />

        <DetailTextBlock
          id="project-solution"
          title={detailPage.sections.proposedSolution}
          items={details?.proposedSolution}
        />

        <DetailTextBlock
          id="project-features"
          title={detailPage.sections.keyFeatures}
          items={details?.keyFeatures}
          asList
        />

        <DetailTextBlock
          id="project-architecture"
          title={detailPage.sections.architectureOverview}
          items={details?.architectureOverview}
        />

        {project.technologies.length > 0 ? (
          <section
            aria-labelledby="project-stack"
            className="flex flex-col gap-4 border-t border-border pt-8"
          >
            <h2 id="project-stack" className="font-display text-2xl font-semibold text-text">
              {detailPage.sections.stack}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <DetailTextBlock
          id="project-contribution"
          title={detailPage.sections.personalContribution}
          items={details?.personalContribution}
        />

        <DetailTextBlock
          id="project-challenges"
          title={detailPage.sections.challenges}
          items={details?.challenges}
          asList
        />

        <DetailTextBlock
          id="project-results"
          title={detailPage.sections.results}
          items={details?.results}
          asList
        />

        <DetailTextBlock
          id="project-lessons"
          title={detailPage.sections.lessonsLearned}
          items={details?.lessonsLearned}
          asList
        />

        {details?.screenshots && details.screenshots.length > 0 ? (
          <div className="border-t border-border pt-8">
            <ProjectGallery
              title={detailPage.sections.screenshots}
              screenshots={details.screenshots}
              lightboxLabels={detailPage.lightbox}
            />
          </div>
        ) : null}

        {relatedProjects.length > 0 ? (
          <section
            aria-labelledby="project-related"
            className="flex flex-col gap-6 border-t border-border pt-8"
          >
            <h2 id="project-related" className="font-display text-2xl font-semibold text-text">
              {detailPage.sections.relatedProjects}
            </h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {relatedProjects.map((related) => (
                <li key={related.slug}>
                  <ProjectCard
                    project={related}
                    statuses={content.statuses}
                    labels={content.labels}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav
          aria-label={detailPage.backToProjects}
          className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <div>
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="flex flex-col gap-1 rounded-sm border border-border bg-surface p-4 transition-brand hover:border-accent"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <Icon icon={ArrowLeft} size="sm" />
                  {detailPage.previousProject}
                </span>
                <span className="font-display text-base font-semibold text-text">
                  {prevProject.title}
                </span>
              </Link>
            ) : null}
          </div>

          <div className="sm:text-right">
            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="flex flex-col gap-1 rounded-sm border border-border bg-surface p-4 transition-brand hover:border-accent sm:items-end"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  {detailPage.nextProject}
                  <Icon icon={ArrowRight} size="sm" />
                </span>
                <span className="font-display text-base font-semibold text-text">
                  {nextProject.title}
                </span>
              </Link>
            ) : null}
          </div>
        </nav>

        <div>
          <Link
            to="/#projets"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-brand hover:text-accent-hover"
          >
            <Icon icon={ArrowLeft} size="sm" />
            <span>{detailPage.backToProjects}</span>
          </Link>
        </div>
      </Container>
    </article>
  );
}
