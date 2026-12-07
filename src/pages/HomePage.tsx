import { lazy, Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '@/components/sections/Hero';
import { SeoHead } from '@/components/seo/SeoHead';
import { seoConfig } from '@/config/seo';
import { useLanguage } from '@/hooks/useLanguage';
import { scrollToSection } from '@/lib/scroll';

const About = lazy(() =>
  import('@/components/sections/About').then((mod) => ({ default: mod.About })),
);
const Projects = lazy(() =>
  import('@/components/sections/Projects').then((mod) => ({ default: mod.Projects })),
);
const Skills = lazy(() =>
  import('@/components/sections/Skills').then((mod) => ({ default: mod.Skills })),
);
const Certifications = lazy(() =>
  import('@/components/sections/Certifications').then((mod) => ({ default: mod.Certifications })),
);
const Parcours = lazy(() =>
  import('@/components/sections/Parcours').then((mod) => ({ default: mod.Parcours })),
);
const Services = lazy(() =>
  import('@/components/sections/Services').then((mod) => ({ default: mod.Services })),
);
const Contact = lazy(() =>
  import('@/components/sections/Contact').then((mod) => ({ default: mod.Contact })),
);

function SectionFallback({ id }: { id: string }) {
  return <div id={id} className="min-h-[24rem]" aria-hidden="true" />;
}

/** Page d'accueil complète : Hero → À propos → Projets → Compétences → Certifications → Parcours → Prestations → Contact. */
export function HomePage() {
  const { hash } = useLocation();
  const { language } = useLanguage();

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
      <SeoHead
        title={seoConfig.defaultTitle[language]}
        description={seoConfig.defaultDescription[language]}
        path="/"
        language={language}
        type="website"
      />
      <Hero />
      <Suspense fallback={<SectionFallback id="a-propos" />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionFallback id="projets" />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback id="competences" />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback id="certifications" />}>
        <Certifications />
      </Suspense>
      <Suspense fallback={<SectionFallback id="parcours" />}>
        <Parcours />
      </Suspense>
      <Suspense fallback={<SectionFallback id="prestations" />}>
        <Services />
      </Suspense>
      <Suspense fallback={<SectionFallback id="contact" />}>
        <Contact />
      </Suspense>
    </div>
  );
}
