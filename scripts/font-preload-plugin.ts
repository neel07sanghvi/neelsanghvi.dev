import type { Plugin } from 'vite';

/**
 * Adds <link rel="preload"> for the fonts the hero paints first, so the browser
 * fetches them in parallel with the CSS instead of discovering them after it.
 * File names are hashed, so they're looked up in the final bundle.
 */
export const fontPreloadPlugin = (patterns: RegExp[]): Plugin => ({
  name: 'font-preload',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(_html, ctx) {
      if (!ctx.bundle) return [];
      const files = Object.keys(ctx.bundle).filter((f) => f.endsWith('.woff2') && patterns.some((p) => p.test(f)));
      return files.map((file) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head' as const,
      }));
    },
  },
});
