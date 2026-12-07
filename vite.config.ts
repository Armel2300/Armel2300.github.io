import { statSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';

const CV_VIRTUAL_ID = 'virtual:cv-availability';
const RESOLVED_CV_VIRTUAL_ID = `\0${CV_VIRTUAL_ID}`;
const CRITICAL_FONT_PREFIXES = [
  'assets/space-grotesk-latin-700-normal-',
  'assets/inter-latin-400-normal-',
];

function hasPublicDocument(relativePath: string): boolean {
  const fullPath = fileURLToPath(new URL(`./public${relativePath}`, import.meta.url));

  try {
    const stats = statSync(fullPath);
    return stats.isFile() && stats.size > 0;
  } catch {
    return false;
  }
}

function cvAvailabilityPlugin(): Plugin {
  return {
    name: 'portfolio-cv-availability',
    resolveId(id) {
      if (id === CV_VIRTUAL_ID) {
        return RESOLVED_CV_VIRTUAL_ID;
      }

      return null;
    },
    load(id) {
      if (id !== RESOLVED_CV_VIRTUAL_ID) {
        return null;
      }

      const availability = {
        fr: hasPublicDocument('/documents/cv-armel-bossoukpo-fr.pdf'),
        en: hasPublicDocument('/documents/cv-armel-bossoukpo-en.pdf'),
      };

      return `export const cvAvailability = ${JSON.stringify(availability)};`;
    },
  };
}

function criticalFontPreloadPlugin(basePath: string): Plugin {
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;

  return {
    name: 'portfolio-critical-font-preload',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) {
          return [];
        }

        const tags: HtmlTagDescriptor[] = [];

        for (const fileName of Object.keys(ctx.bundle)) {
          if (
            fileName.endsWith('.woff2') &&
            CRITICAL_FONT_PREFIXES.some((prefix) => fileName.startsWith(prefix))
          ) {
            tags.push({
              tag: 'link',
              attrs: {
                rel: 'preload',
                as: 'font',
                type: 'font/woff2',
                href: `${normalizedBase}${fileName}`,
                crossorigin: 'anonymous',
              },
              injectTo: 'head',
            });
          }
        }

        return tags;
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_BASE_PATH || '/';

  return {
    base,
    plugins: [react(), tailwindcss(), cvAvailabilityPlugin(), criticalFontPreloadPlugin(base)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-i18n',
                test: /node_modules[\\/](i18next|react-i18next)/,
              },
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});
