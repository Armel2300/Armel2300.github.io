import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToSection } from '@/lib/scroll';

interface SectionLinkProps {
  sectionId: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  'aria-current'?: 'location' | undefined;
}

/**
 * Lien vers une section de la page d'accueil.
 * Sur place, le défilement est géré sans recharger ni empiler l'historique ;
 * depuis une autre route, le routeur navigue puis la page d'accueil reprend le hash.
 */
export function SectionLink({
  sectionId,
  children,
  className,
  onNavigate,
  'aria-current': ariaCurrent,
}: SectionLinkProps) {
  const { pathname } = useLocation();

  return (
    <Link
      to={`/#${sectionId}`}
      className={className}
      aria-current={ariaCurrent}
      onClick={(event) => {
        onNavigate?.();

        if (pathname === '/') {
          event.preventDefault();
          scrollToSection(sectionId);
        }
      }}
    >
      {children}
    </Link>
  );
}
