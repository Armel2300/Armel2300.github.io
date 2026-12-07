import { seoConfig } from '@/config/seo';
import { projectsContent as projectsFr } from '@/content/fr/projects';
import { privacyContent as privacyFr } from '@/content/fr/privacy';
import frTranslations from '@/i18n/locales/fr.json';
import { buildCanonicalUrl, buildHreflangLinks, buildResolvedSeoMetadata } from '@/lib/seo';

export interface PrerenderRouteEntry {
  outputFile: string;
  headHtml: string;
}

export interface StaticSeoSnapshot {
  pages: readonly PrerenderRouteEntry[];
  sitemapXml: string;
  robotsTxt: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replaceAll('<', '\\u003c');
}

function isPlaceholder(value: string): boolean {
  return value.startsWith('[À COMPLÉTER') || value.startsWith('[TO FILL IN');
}

function renderHeadTags(input: Parameters<typeof buildResolvedSeoMetadata>[0]): string {
  const seo = buildResolvedSeoMetadata(input);
  const lines: string[] = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" data-seo-managed="true" />`,
    `<meta name="keywords" content="${escapeHtml(seo.keywords)}" data-seo-managed="true" />`,
    `<meta name="author" content="${escapeHtml(seo.author)}" data-seo-managed="true" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" data-seo-managed="true" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" data-seo-managed="true" />`,
  ];

  for (const alt of seo.hreflangLinks) {
    lines.push(
      `<link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" data-seo-managed="true" />`,
    );
  }

  lines.push(
    `<meta property="og:title" content="${escapeHtml(seo.og.title)}" data-seo-managed="true" />`,
    `<meta property="og:description" content="${escapeHtml(seo.og.description)}" data-seo-managed="true" />`,
    `<meta property="og:type" content="${escapeHtml(seo.og.type)}" data-seo-managed="true" />`,
    `<meta property="og:url" content="${escapeHtml(seo.og.url)}" data-seo-managed="true" />`,
    `<meta property="og:site_name" content="${escapeHtml(seo.og.siteName)}" data-seo-managed="true" />`,
    `<meta property="og:locale" content="${escapeHtml(seo.og.locale)}" data-seo-managed="true" />`,
    `<meta property="og:locale:alternate" content="${escapeHtml(seo.og.alternateLocale)}" data-seo-managed="true" />`,
    `<meta property="og:image" content="${escapeHtml(seo.og.image)}" data-seo-managed="true" />`,
    `<meta property="og:image:width" content="${String(seo.og.imageWidth)}" data-seo-managed="true" />`,
    `<meta property="og:image:height" content="${String(seo.og.imageHeight)}" data-seo-managed="true" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.og.imageAlt)}" data-seo-managed="true" />`,
    `<meta name="twitter:card" content="${escapeHtml(seo.twitter.card)}" data-seo-managed="true" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.twitter.title)}" data-seo-managed="true" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.twitter.description)}" data-seo-managed="true" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.twitter.image)}" data-seo-managed="true" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(seo.twitter.imageAlt)}" data-seo-managed="true" />`,
    `<script type="application/ld+json" data-seo-managed="true" data-seo-schema="person">${escapeJsonLd(seo.structuredData.person)}</script>`,
    `<script type="application/ld+json" data-seo-managed="true" data-seo-schema="website">${escapeJsonLd(seo.structuredData.website)}</script>`,
  );

  return lines.map((line) => `    ${line}`).join('\n');
}

function buildSitemapXml(routes: readonly string[]): string {
  const entries = routes.map((routePath) => {
    const loc = buildCanonicalUrl(routePath);
    const alternates = buildHreflangLinks(routePath)
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`,
      )
      .join('\n');

    return ['  <url>', `    <loc>${escapeHtml(loc)}</loc>`, alternates, '  </url>'].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt(): string {
  const sitemapUrl = buildCanonicalUrl('/sitemap.xml');
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');
}

/**
 * Point d'entrée SSR exécuté au build par `scripts/generate-seo.mjs` pour produire
 * les pages HTML pré-rendues, `sitemap.xml` et `robots.txt` depuis `site.ts`,
 * `seo.ts` et les fiches projets.
 */
export function getStaticSeoSnapshot(): StaticSeoSnapshot {
  const pages: PrerenderRouteEntry[] = [
    {
      outputFile: 'index.html',
      headHtml: renderHeadTags({
        title: seoConfig.defaultTitle.fr,
        description: seoConfig.defaultDescription.fr,
        path: '/',
        language: 'fr',
        type: 'website',
      }),
    },
    {
      outputFile: 'privacy/index.html',
      headHtml: renderHeadTags({
        title: seoConfig.titleTemplate.replace('%s', privacyFr.title),
        description: privacyFr.description,
        path: '/privacy',
        language: 'fr',
        type: 'website',
      }),
    },
    ...projectsFr.items.map((project) => ({
      outputFile: `projects/${project.slug}/index.html`,
      headHtml: renderHeadTags({
        title: seoConfig.titleTemplate.replace('%s', project.title),
        description: isPlaceholder(project.summary)
          ? projectsFr.detailPage.metaDescriptionFallback.replace('{{title}}', project.title)
          : project.summary,
        path: `/projects/${project.slug}`,
        language: 'fr',
        type: 'article',
      }),
    })),
    {
      outputFile: '404.html',
      headHtml: renderHeadTags({
        title: seoConfig.titleTemplate.replace('%s', frTranslations.notFound.title),
        description: frTranslations.notFound.description,
        path: '/404',
        language: 'fr',
        type: 'website',
        noindex: true,
      }),
    },
  ];

  const sitemapRoutes = [
    '/',
    ...projectsFr.items.map((project) => `/projects/${project.slug}`),
    '/privacy',
  ];

  return {
    pages,
    sitemapXml: buildSitemapXml(sitemapRoutes),
    robotsTxt: buildRobotsTxt(),
  };
}
