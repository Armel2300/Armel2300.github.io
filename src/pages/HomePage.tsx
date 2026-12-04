import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Container } from '@/components/common';
import { NAV_ITEMS } from '@/config/navigation';
import { scrollToSection } from '@/lib/scroll';

/**
 * Accueil provisoire : une section par entrée de navigation, avec seulement
 * un identifiant et un titre. Le contenu réel arrive aux étapes suivantes.
 */
export function HomePage() {
  const { t } = useTranslation();
  const { hash } = useLocation();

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
      {NAV_ITEMS.map((item, index) => {
        const Heading = index === 0 ? 'h1' : 'h2';

        return (
          <section
            key={item.id}
            id={item.id}
            aria-labelledby={`${item.id}-title`}
            className="flex min-h-[80vh] items-center border-b border-border py-section last:border-b-0"
          >
            <Container size="wide">
              <Heading
                id={`${item.id}-title`}
                className="font-display text-4xl text-text sm:text-5xl"
              >
                {t(item.labelKey)}
              </Heading>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
