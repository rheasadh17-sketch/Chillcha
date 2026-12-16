import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {STATIC_SEO_ROUTES} from './src/data/seoMeta';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaTag(
  html: string,
  attr: 'name' | 'property',
  key: string,
  value: string,
): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+[^>]*\\b${attr}="${escapedKey}"[^>]*>`, 'i');
  if (!pattern.test(html)) {
    throw new Error(`Missing <meta ${attr}="${key}"> in dist/index.html`);
  }
  const replacement = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
  return html.replace(pattern, () => replacement);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static HTML entry files for each canonical route so crawlers
      // receive unique <title>, meta description, and Open Graph tags on load.
      {
        name: 'generate-seo-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const templatePath = path.join(distDir, 'index.html');
          if (!fs.existsSync(templatePath)) {
            return;
          }
          const template = fs.readFileSync(templatePath, 'utf8');

          for (const meta of STATIC_SEO_ROUTES) {
            let html = template;
            const titlePattern = /<title>[\s\S]*?<\/title>/i;
            if (!titlePattern.test(html)) {
              throw new Error('Missing <title> in dist/index.html');
            }
            html = html.replace(titlePattern, () => `<title>${escapeHtml(meta.title)}</title>`);
            html = replaceMetaTag(html, 'name', 'description', meta.description);
            html = replaceMetaTag(html, 'property', 'og:type', meta.type);
            html = replaceMetaTag(html, 'property', 'og:title', meta.title);
            html = replaceMetaTag(html, 'property', 'og:description', meta.description);
            html = replaceMetaTag(html, 'property', 'og:image', meta.image);
            html = replaceMetaTag(html, 'name', 'twitter:title', meta.title);
            html = replaceMetaTag(html, 'name', 'twitter:description', meta.description);
            html = replaceMetaTag(html, 'name', 'twitter:image', meta.image);

            if (meta.type === 'article') {
              const articleTags: string[] = [];
              if (meta.publishedTime) {
                articleTags.push(
                  `<meta property="article:published_time" content="${escapeHtml(meta.publishedTime)}" />`,
                );
              }
              if (meta.section) {
                articleTags.push(
                  `<meta property="article:section" content="${escapeHtml(meta.section)}" />`,
                );
              }
              if (articleTags.length > 0) {
                html = html.replace(
                  '</head>',
                  () => `    ${articleTags.join('\n    ')}\n  </head>`,
                );
              }
            }

            const outFile = path.join(distDir, `${meta.path.slice(1)}.html`);
            fs.mkdirSync(path.dirname(outFile), {recursive: true});
            fs.writeFileSync(outFile, html, 'utf8');
          }

          let notFoundHtml = template;
          const notFoundTitle = 'Page Not Found | CHILLCHA';
          const notFoundDesc = 'The CHILLCHA page you requested could not be found.';
          notFoundHtml = notFoundHtml.replace(
            /<title>[\s\S]*?<\/title>/i,
            () => `<title>${escapeHtml(notFoundTitle)}</title>`,
          );
          notFoundHtml = replaceMetaTag(notFoundHtml, 'name', 'description', notFoundDesc);
          notFoundHtml = replaceMetaTag(notFoundHtml, 'property', 'og:type', 'website');
          notFoundHtml = replaceMetaTag(notFoundHtml, 'property', 'og:title', notFoundTitle);
          notFoundHtml = replaceMetaTag(notFoundHtml, 'property', 'og:description', notFoundDesc);
          notFoundHtml = replaceMetaTag(notFoundHtml, 'name', 'twitter:title', notFoundTitle);
          notFoundHtml = replaceMetaTag(notFoundHtml, 'name', 'twitter:description', notFoundDesc);
          notFoundHtml = notFoundHtml.replace(
            '</head>',
            () => '    <meta name="robots" content="noindex, follow" />\n  </head>',
          );
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
