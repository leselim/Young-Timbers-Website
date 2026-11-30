/* =========================================================
   Builds docs/preview.html

   The preview is a single, self-contained file: the project
   stylesheet is inlined, the wordmark and project images are
   embedded, and the Work and project pages are rendered from
   the same React components the deployed site uses. It opens
   straight from the file system and can be emailed or dropped
   on any static host.

   Run it after editing src/index.css, src/content or any page,
   so the preview never drifts from the app:

       npm install
       node build/build-preview.mjs

   It uses esbuild, which is installed with Vite.
   ========================================================= */
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

const ENDPOINT =
  'https://script.google.com/macros/s/AKfycbx4SdMZrXXj8AFwI-POmBUikaPKY_ZQpZJCjoeb77cDtponCTpgTIg4Klj30Nh3VSU2/exec';

const css = readFileSync(resolve(root, 'src/index.css'), 'utf8')
  .split('\n')
  .filter((line) => !line.trim().startsWith('@tailwind'))
  .join('\n')
  .trim();

const logo = readFileSync(resolve(root, 'public/young-timbers-logo.png')).toString('base64');
const favicon = readFileSync(resolve(root, 'public/favicon.svg')).toString('base64');
const portrait = readFileSync(resolve(root, 'public/leseli-morakile.jpg')).toString('base64');

/* ---- render the React pages to static HTML ---- */
const bundle = resolve(here, '.render-pages.bundle.mjs');
await esbuild.build({
  entryPoints: [resolve(here, 'render-pages.jsx')],
  outfile: bundle,
  bundle: true,
  platform: 'node',
  format: 'esm',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  logLevel: 'warning',
});
const { renderAll } = await import(pathToFileURL(bundle).href);
const pages = renderAll();
rmSync(bundle, { force: true });

/* ---- images: every /work/<project>/<name>.jpg used by the pages is embedded once ---- */
const assets = {};
const IMG = /src="\/work\/([a-z0-9-]+)\/([a-z0-9-]+)\.jpg"/g;
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
/* React 19 may add <link rel="preload"> hints to static markup; the preview has no use for them. */
/* Short loops are embedded as data URIs too, so the preview stays one file. */
const dataUri = (file, type) =>
  `data:${type};base64,${readFileSync(resolve(root, 'public', file.replace(/^\//, ''))).toString('base64')}`;
const embedVideo = (html) =>
  html
    .replace(/src="(\/work\/[a-z0-9-]+\/[a-z0-9-]+\.mp4)"/g, (_, f) => `src="${dataUri(f, 'video/mp4')}"`)
    .replace(/poster="(\/work\/[a-z0-9-]+\/[a-z0-9-]+\.jpg)"/g, (_, f) => `poster="${dataUri(f, 'image/jpeg')}"`);
/* The brand guide PDF is embedded too, so its download link works from the single file. */
const embedPdf = (html) =>
  html.replace(/href="(\/work\/[a-z0-9-]+\/[A-Za-z0-9-]+\.pdf)"/g, (_, f) => `href="${dataUri(f, 'application/pdf')}"`);
const embed = (html) =>
  embedPdf(embedVideo(html)).replace(/<link rel="preload"[^>]*>/g, '').replace(IMG, (_, project, name) => {
    const key = `${project}/${name}`;
    if (!assets[key]) {
      const file = readFileSync(resolve(root, `public/work/${project}/${name}.jpg`));
      assets[key] = `data:image/jpeg;base64,${file.toString('base64')}`;
    }
    return `data-asset="${key}" src="${PIXEL}"`;
  });

const html = readFileSync(resolve(here, 'preview.template.html'), 'utf8')
  .replace('__SELECTED_WORK__', () => embed(pages.selected))
  .replace('__WORK_PAGE__', () => embed(pages.work))
  .replace('__RESTART_PAGE__', () => embed(pages.restart))
  .replace('__BEAUVEN_PAGE__', () => embed(pages.beauven))
  .replace('__NOT_FOUND_PAGE__', () => embed(pages.notFound))
  .replace('__ASSETS__', () => JSON.stringify(assets))
  .replace('__CSS__', () => css)
  .replace('__LOGO__', () => `data:image/png;base64,${logo}`)
  .replace('__FAVICON__', () => `data:image/svg+xml;base64,${favicon}`)
  .replace('__PORTRAIT__', () => `data:image/jpeg;base64,${portrait}`)
  .replace('__ENDPOINT__', () => ENDPOINT);

writeFileSync(resolve(root, 'docs/preview.html'), html);
console.log(`docs/preview.html written (${(html.length / 1024).toFixed(0)} kB, ${Object.keys(assets).length} images)`);
