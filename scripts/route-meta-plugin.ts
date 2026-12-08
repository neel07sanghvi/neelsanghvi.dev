import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { allRouteMeta, SITE_URL, type RouteMeta } from '../src/data/routeMeta';

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replace the content="" of a meta tag, matched by its name/property attribute */
const setMeta = (html: string, attr: 'name' | 'property', key: string, value: string) => {
  const re = new RegExp(`(<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`route-meta: <meta ${attr}="${key}"> not found in index.html`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
};

export const renderRouteHtml = (template: string, meta: RouteMeta) => {
  const url = `${SITE_URL}${meta.path}`;
  const image = `${SITE_URL}${meta.image}`;
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = setMeta(html, 'name', 'description', meta.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', meta.imageAlt);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);
  return html;
};

/**
 * After the build, write dist/<route>.html for every work and case study
 * page, each with its own title, description and preview image. Crawlers that
 * don't run JavaScript (LinkedIn, WhatsApp, Slack…) read these; the app itself
 * still boots from the same bundle.
 */
export const routeMetaPlugin = (): Plugin => {
  let outDir = 'dist';
  return {
    name: 'route-meta',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const meta of allRouteMeta()) {
        // Flat files (/work/instead.html) rather than folders (/work/instead/index.html):
        // Cloudflare Pages serves /work/instead directly from instead.html, while a
        // folder index makes it 308-redirect to /work/instead/ first.
        const file = path.join(outDir, `${meta.path}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, renderRouteHtml(template, meta));
      }
    },
  };
};
