import { useEffect } from 'react';
import { buildResolvedSeoMetadata, type PageSeoInput } from '@/lib/seo';

const SEO_MANAGED_ATTR = 'data-seo-managed';

function appendMeta(attributes: Record<string, string>): void {
  const tag = document.createElement('meta');
  tag.setAttribute(SEO_MANAGED_ATTR, 'true');
  for (const [key, value] of Object.entries(attributes)) {
    tag.setAttribute(key, value);
  }
  document.head.appendChild(tag);
}

function appendLink(attributes: Record<string, string>): void {
  const tag = document.createElement('link');
  tag.setAttribute(SEO_MANAGED_ATTR, 'true');
  for (const [key, value] of Object.entries(attributes)) {
    tag.setAttribute(key, value);
  }
  document.head.appendChild(tag);
}

function appendJsonLd(id: string, payload: Record<string, unknown>): void {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute(SEO_MANAGED_ATTR, 'true');
  script.setAttribute('data-seo-schema', id);
  script.textContent = JSON.stringify(payload);
  document.head.appendChild(script);
}

export type SeoHeadProps = PageSeoInput;

/**
 * Synchronise le `<head>` lors des navigations SPA et des changements de langue.
 * Supprime les balises pré-rendues ou précédentes marquées `data-seo-managed="true"`
 * avant d'injecter les nouvelles afin d'éviter tout doublon.
 */
export function SeoHead({
  title,
  description,
  path,
  language,
  type = 'website',
  noindex = false,
}: SeoHeadProps) {
  useEffect(() => {
    const seo = buildResolvedSeoMetadata({
      title,
      description,
      path,
      language,
      type,
      noindex,
    });

    document.title = seo.title;

    const existingManaged = document.head.querySelectorAll(`[${SEO_MANAGED_ATTR}="true"]`);
    for (const node of existingManaged) {
      node.remove();
    }

    appendMeta({ name: 'description', content: seo.description });
    appendMeta({ name: 'keywords', content: seo.keywords });
    appendMeta({ name: 'author', content: seo.author });
    appendMeta({ name: 'robots', content: seo.robots });

    appendLink({ rel: 'canonical', href: seo.canonicalUrl });
    for (const alt of seo.hreflangLinks) {
      appendLink({ rel: 'alternate', hreflang: alt.hreflang, href: alt.href });
    }

    appendMeta({ property: 'og:title', content: seo.og.title });
    appendMeta({ property: 'og:description', content: seo.og.description });
    appendMeta({ property: 'og:type', content: seo.og.type });
    appendMeta({ property: 'og:url', content: seo.og.url });
    appendMeta({ property: 'og:site_name', content: seo.og.siteName });
    appendMeta({ property: 'og:locale', content: seo.og.locale });
    appendMeta({ property: 'og:locale:alternate', content: seo.og.alternateLocale });
    appendMeta({ property: 'og:image', content: seo.og.image });
    appendMeta({ property: 'og:image:width', content: String(seo.og.imageWidth) });
    appendMeta({ property: 'og:image:height', content: String(seo.og.imageHeight) });
    appendMeta({ property: 'og:image:alt', content: seo.og.imageAlt });

    appendMeta({ name: 'twitter:card', content: seo.twitter.card });
    appendMeta({ name: 'twitter:title', content: seo.twitter.title });
    appendMeta({ name: 'twitter:description', content: seo.twitter.description });
    appendMeta({ name: 'twitter:image', content: seo.twitter.image });
    appendMeta({ name: 'twitter:image:alt', content: seo.twitter.imageAlt });

    appendJsonLd('person', seo.structuredData.person);
    appendJsonLd('website', seo.structuredData.website);
  }, [description, language, noindex, path, title, type]);

  return null;
}
