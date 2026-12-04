import { useEffect, useState } from 'react';

/**
 * Retourne l'identifiant de la section actuellement visible.
 * Le calcul se fait au scroll (throttlé via requestAnimationFrame) et tient
 * compte de la hauteur de l'en-tête fixe. En bas de page, la dernière section
 * est considérée active.
 */
export function useScrollSpy(ids: readonly string[], enabled = true): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const header = document.getElementById('site-header');
      const offset = (header?.getBoundingClientRect().height ?? 68) + 24;
      let current: string | null = null;

      for (const id of ids) {
        const element = document.getElementById(id);

        if (!element) {
          continue;
        }

        if (element.getBoundingClientRect().top - offset <= 1) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atBottom && ids.length > 0) {
        current = ids[ids.length - 1] ?? current;
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [enabled, ids]);

  return enabled ? activeId : null;
}
