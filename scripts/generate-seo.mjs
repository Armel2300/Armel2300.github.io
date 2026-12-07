import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const tempSsrDir = path.resolve(rootDir, 'node_modules/.tmp/seo-ssr');
const seoBlockPattern = /<!--\s*SEO:START\s*-->[\s\S]*?<!--\s*SEO:END\s*-->/;
const fallbackTitlePattern = /<title>[\s\S]*?<\/title>/;

function injectHeadTags(templateHtml, headHtml) {
  if (seoBlockPattern.test(templateHtml)) {
    return templateHtml.replace(
      seoBlockPattern,
      `<!-- SEO:START -->\n${headHtml}\n    <!-- SEO:END -->`,
    );
  }

  if (fallbackTitlePattern.test(templateHtml)) {
    return templateHtml.replace(fallbackTitlePattern, headHtml);
  }

  return templateHtml.replace('</head>', `${headHtml}\n  </head>`);
}

async function main() {
  await build({
    configFile: path.resolve(rootDir, 'vite.config.ts'),
    logLevel: 'silent',
    build: {
      ssr: path.resolve(rootDir, 'src/seo/prerenderData.ts'),
      outDir: tempSsrDir,
      emptyOutDir: true,
      write: true,
      rollupOptions: {
        output: {
          entryFileNames: 'prerenderData.mjs',
        },
      },
    },
  });

  const moduleUrl = pathToFileURL(path.join(tempSsrDir, 'prerenderData.mjs')).href;
  const { getStaticSeoSnapshot } = await import(moduleUrl);
  const snapshot = getStaticSeoSnapshot();

  const templateHtml = await readFile(path.join(distDir, 'index.html'), 'utf8');

  for (const page of snapshot.pages) {
    const targetPath = path.join(distDir, page.outputFile);
    await mkdir(path.dirname(targetPath), { recursive: true });
    await writeFile(targetPath, injectHeadTags(templateHtml, page.headHtml), 'utf8');
  }

  await writeFile(path.join(distDir, 'sitemap.xml'), snapshot.sitemapXml, 'utf8');
  await writeFile(path.join(distDir, 'robots.txt'), snapshot.robotsTxt, 'utf8');

  await rm(tempSsrDir, { recursive: true, force: true });

  console.log(
    `SEO statique généré : ${String(snapshot.pages.length)} pages pré-rendues, sitemap.xml et robots.txt.`,
  );
}

main().catch((error) => {
  console.error('Échec de la génération SEO statique :', error);
  process.exitCode = 1;
});
