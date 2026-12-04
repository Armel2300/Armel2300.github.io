const HEADER_OFFSET_FALLBACK = 68;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getHeaderOffset(): number {
  const header = document.getElementById('site-header');

  return header?.getBoundingClientRect().height ?? HEADER_OFFSET_FALLBACK;
}

/**
 * Fait défiler la page jusqu'à une section, en tenant compte de l'en-tête fixe.
 * L'URL est mise à jour sans empiler une entrée d'historique.
 */
export function scrollToSection(id: string, options: { updateHash?: boolean } = {}): boolean {
  const target = document.getElementById(id);

  if (!target) {
    return false;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset() - 8;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });

  if (options.updateHash !== false) {
    window.history.replaceState(null, '', `#${id}`);
  }

  return true;
}

/** Remonte en haut de page en respectant `prefers-reduced-motion`. */
export function scrollToTop(behavior: ScrollBehavior = 'smooth'): void {
  window.scrollTo({
    top: 0,
    behavior: behavior === 'smooth' && prefersReducedMotion() ? 'auto' : behavior,
  });

  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
}
