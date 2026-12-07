import { seoConfig } from '@/config/seo';
import { siteConfig } from '@/config/site';
import type { Language } from '@/i18n';

export interface HreflangLink {
  hreflang: 'fr' | 'en' | 'x-default';
  href: string;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  language: Language;
  type?: 'website' | 'article';
  noindex?: boolean;
}

export interface ResolvedSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  author: string;
  robots: string;
  canonicalUrl: string;
  hreflangLinks: readonly HreflangLink[];
  og: {
    title: string;
    description: string;
    type: 'website' | 'article';
    url: string;
    siteName: string;
    locale: string;
    alternateLocale: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: string;
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  structuredData: {
    person: Record<string, unknown>;
    website: Record<string, unknown>;
  };
}

function isConfiguredValue(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes('TON_USERNAME_GITHUB') &&
    !trimmed.includes('[À COMPLÉTER') &&
    !trimmed.includes('[TO FILL IN')
  );
}

function getBaseSiteOriginAndPath(): string {
  const origin = siteConfig.siteUrl.replace(/\/+$/, '');
  const basePath =
    siteConfig.basePath === '/' ? '' : `/${siteConfig.basePath.replace(/^\/+|\/+$/g, '')}`;
  return `${origin}${basePath}`;
}

/** Construit une URL canonique absolue à partir de `siteConfig.siteUrl` et `basePath`. */
export function buildCanonicalUrl(routePath: string): string {
  const root = getBaseSiteOriginAndPath();
  if (routePath === '/' || routePath === '') {
    return `${root}/`;
  }

  const normalized = routePath.replace(/^\/+/, '');
  return `${root}/${normalized}`;
}

/** Construit l'URL absolue d'un fichier public (ex. image OG) depuis `site.ts`. */
export function buildPublicAssetAbsoluteUrl(assetPath: string): string {
  const root = getBaseSiteOriginAndPath();
  const normalized = assetPath.replace(/^\/+/, '');
  return `${root}/${normalized}`;
}

/** Génère les liens hreflang (`fr`, `en`, `x-default`) pour une route donnée. */
export function buildHreflangLinks(routePath: string): readonly HreflangLink[] {
  const canonical = buildCanonicalUrl(routePath);

  return [
    { hreflang: 'fr', href: `${canonical}?lang=fr` },
    { hreflang: 'en', href: `${canonical}?lang=en` },
    { hreflang: 'x-default', href: canonical },
  ];
}

/** Construit les données structurées JSON-LD `Person` et `WebSite` sans donnée inventée. */
export function buildStructuredData(language: Language): {
  person: Record<string, unknown>;
  website: Record<string, unknown>;
} {
  const homeUrl = buildCanonicalUrl('/');
  const personId = `${homeUrl}#person`;
  const websiteId = `${homeUrl}#website`;

  const sameAs = siteConfig.socials
    .filter((social) => social.enabled && isConfiguredValue(social.href))
    .map((social) => social.href);

  const person: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: siteConfig.shortName,
    alternateName: siteConfig.fullName,
    url: homeUrl,
    jobTitle: siteConfig.role[language],
    description: seoConfig.defaultDescription[language],
    email: `mailto:${siteConfig.contact.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.country[language],
    },
    knowsLanguage: ['fr', 'en'],
  };

  if (sameAs.length > 0) {
    person.sameAs = sameAs;
  }

  if (siteConfig.displayFlags.showPhoto && isConfiguredValue(siteConfig.photoPath)) {
    person.image = buildPublicAssetAbsoluteUrl(siteConfig.photoPath);
  }

  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: homeUrl,
    name: seoConfig.defaultTitle[language],
    description: seoConfig.defaultDescription[language],
    inLanguage: [seoConfig.locales.fr.replace('_', '-'), seoConfig.locales.en.replace('_', '-')],
    author: {
      '@id': personId,
    },
  };

  return { person, website };
}

/** Résout l'ensemble des métadonnées SEO pour une page donnée. */
export function buildResolvedSeoMetadata(input: PageSeoInput): ResolvedSeoMetadata {
  const { title, description, path, language, type = 'website', noindex = false } = input;
  const canonicalUrl = buildCanonicalUrl(path);
  const ogImageUrl = buildPublicAssetAbsoluteUrl(seoConfig.ogImages[language]);
  const ogImageAlt =
    language === 'fr'
      ? `Carte de présentation d’${siteConfig.shortName} — ${siteConfig.role.fr}`
      : `Preview card for ${siteConfig.shortName} — ${siteConfig.role.en}`;
  const alternateLang: Language = language === 'fr' ? 'en' : 'fr';

  return {
    title,
    description,
    keywords: seoConfig.keywords[language].join(', '),
    author: siteConfig.shortName,
    robots: noindex ? 'noindex, follow' : 'index, follow',
    canonicalUrl,
    hreflangLinks: noindex ? [] : buildHreflangLinks(path),
    og: {
      title,
      description,
      type,
      url: canonicalUrl,
      siteName: siteConfig.shortName,
      locale: seoConfig.locales[language],
      alternateLocale: seoConfig.locales[alternateLang],
      image: ogImageUrl,
      imageWidth: seoConfig.ogImageDimensions.width,
      imageHeight: seoConfig.ogImageDimensions.height,
      imageAlt: ogImageAlt,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      image: ogImageUrl,
      imageAlt: ogImageAlt,
    },
    structuredData: buildStructuredData(language),
  };
}
