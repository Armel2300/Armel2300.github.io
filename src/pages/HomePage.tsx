import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Container } from '@/components/common';
import { Hero } from '@/components/sections/Hero';
import { NAV_ITEMS } from '@/config/navigation';
import { scrollToSection } from '@/lib/scroll';

/**
 * Accueil : la section Hero est construite à l'étape 6, les autres sections
 * gardent provisoirement leur identifiant et leur titre.
 */
export function HomePage() {
  const { t } = useTranslation();
  const { hash } = useLocation();
  const sections = NAV_ITEMS.filter((item) => item.id !== 'accueil');

  useEffect(() => {
    const id = hash.replace(/^#/, '');

    if (!id) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      scrollToSection(id, { updateHash: false });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [hash]);

  return (
    <div>
      <Hero />

      {sections.map((item) => (
        <section
          key={item.id}
          id={item.id}
          aria-labelledby={`${item.id}-title`}
          className="flex min-h-[80vh] items-center border-b border-border py-section last:border-b-0"
        >
          <Container size="wide">
            <h2 id={`${item.id}-title`} className="font-display text-4xl text-text sm:text-5xl">
              {t(item.labelKey)}
            </h2>
          </Container>
        </section>
      ))}
    </div>
  );
}
