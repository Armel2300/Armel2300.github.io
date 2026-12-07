import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Icon } from '@/components/common';
import { SeoHead } from '@/components/seo/SeoHead';
import { seoConfig } from '@/config/seo';
import { getPrivacyContent } from '@/content';
import { useLanguage } from '@/hooks/useLanguage';

/** Page de confidentialité : transparence sur les données du formulaire et EmailJS. */
export function PrivacyPage() {
  const { language } = useLanguage();
  const content = getPrivacyContent(language);

  return (
    <article className="py-section">
      <SeoHead
        title={seoConfig.titleTemplate.replace('%s', content.title)}
        description={content.description}
        path="/privacy"
        language={language}
        type="website"
      />
      <Container size="narrow" className="flex flex-col gap-10">
        <header className="flex flex-col gap-3">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-text">
            {content.title}
          </h1>
          <p className="max-w-prose text-base leading-relaxed text-text-muted">
            {content.description}
          </p>
        </header>

        <div className="flex flex-col gap-8">
          {content.sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={`privacy-${section.id}`}
              className="flex flex-col gap-3 border-t border-border pt-6"
            >
              <h2
                id={`privacy-${section.id}`}
                className="font-display text-2xl font-semibold text-text"
              >
                {section.title}
              </h2>

              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-prose text-base leading-relaxed text-text-muted"
                >
                  {paragraph}
                </p>
              ))}

              {section.items && section.items.length > 0 ? (
                <ul className="flex flex-col gap-2 pt-1">
                  {section.items.map((item) => (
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
              ) : null}
            </section>
          ))}
        </div>

        <div className="border-t border-border pt-6">
          <Link
            to="/#contact"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent transition-brand hover:text-accent-hover"
          >
            <Icon icon={ArrowLeft} size="sm" />
            <span>{content.backLink}</span>
          </Link>
        </div>
      </Container>
    </article>
  );
}
