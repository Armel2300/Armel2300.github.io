import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/common';
import type { ProjectImage, ProjectsContent } from '@/content/types';
import { useFocusTrap } from '@/hooks/useFocusTrap';

export interface ProjectGalleryProps {
  title: string;
  screenshots: readonly ProjectImage[];
  lightboxLabels: ProjectsContent['detailPage']['lightbox'];
}

/**
 * Galerie de captures WebP avec lightbox accessible (piège de focus, Échap,
 * navigation clavier gauche/droite et retour du focus à la fermeture).
 */
export function ProjectGallery({ title, screenshots, lightboxLabels }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || screenshots.length === 0) {
        return current;
      }
      return (current - 1 + screenshots.length) % screenshots.length;
    });
  }, [screenshots.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || screenshots.length === 0) {
        return current;
      }
      return (current + 1) % screenshots.length;
    });
  }, [screenshots.length]);

  useFocusTrap(activeIndex !== null, dialogRef, close);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, showNext, showPrevious]);

  if (screenshots.length === 0) {
    return null;
  }

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : undefined;

  return (
    <section aria-labelledby="project-screenshots-title" className="flex flex-col gap-5">
      <h2 id="project-screenshots-title" className="font-display text-2xl font-semibold text-text">
        {title}
      </h2>

      <ul className="grid gap-4 sm:grid-cols-2">
        {screenshots.map((shot, index) => (
          <li key={shot.src}>
            <figure className="overflow-hidden rounded-md border border-border bg-surface">
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                }}
                aria-label={`${lightboxLabels.openImage} : ${shot.alt}`}
                className="group relative block w-full overflow-hidden text-left"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-brand group-hover:scale-[1.01]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-sm border border-border bg-surface/90 text-text transition-brand group-hover:border-accent group-hover:text-accent"
                >
                  <Icon icon={Expand} size="sm" />
                </span>
              </button>
              {shot.caption ? (
                <figcaption className="border-t border-border px-4 py-2.5 font-mono text-xs text-text-muted">
                  {shot.caption}
                </figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>

      {activeShot && activeIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 sm:p-8"
          onClick={close}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxLabels.dialogLabel}
            tabIndex={-1}
            onClick={(event) => {
              event.stopPropagation();
            }}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col gap-4 rounded-md border border-border bg-surface p-4 shadow-elevated sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <span className="font-mono text-xs text-text-muted">
                {String(activeIndex + 1)} / {String(screenshots.length)}
              </span>

              <div className="flex items-center gap-2">
                {screenshots.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label={lightboxLabels.previous}
                      className="grid h-11 w-11 place-items-center rounded-sm border border-border bg-bg text-text transition-brand hover:border-accent hover:text-accent"
                    >
                      <Icon icon={ChevronLeft} size="sm" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={lightboxLabels.next}
                      className="grid h-11 w-11 place-items-center rounded-sm border border-border bg-bg text-text transition-brand hover:border-accent hover:text-accent"
                    >
                      <Icon icon={ChevronRight} size="sm" />
                    </button>
                  </>
                ) : null}

                <button
                  type="button"
                  onClick={close}
                  aria-label={lightboxLabels.close}
                  className="grid h-11 w-11 place-items-center rounded-sm border border-border bg-bg text-text transition-brand hover:border-accent hover:text-accent"
                >
                  <Icon icon={X} size="sm" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-bg p-2">
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                decoding="async"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            {activeShot.caption ? (
              <p className="font-mono text-xs text-text-muted">{activeShot.caption}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
