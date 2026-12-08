// Title, description and preview image for every page that has its own URL.
// Used by the pages themselves (client side) and by the build step in
// vite.config.ts that writes a static HTML file per route for link previews.
// Relative imports only: this file is also loaded by the Vite config.
import { workData } from './work';
import { caseStudies } from './caseStudies';

export const SITE_URL = 'https://neelsanghvi.dev';
export const DEFAULT_IMAGE = '/og-image.png';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Path under /public, e.g. '/og/eval-platform.png' */
  image: string;
  imageAlt: string;
}

export const workMeta = (slug: string): RouteMeta | null => {
  const work = workData[slug];
  if (!work) return null;
  const title = `${work.company} — ${work.role} | Neel Sanghvi`;
  return {
    path: `/work/${slug}`,
    title,
    description: work.summary,
    image: DEFAULT_IMAGE,
    imageAlt: title,
  };
};

export const caseStudyMeta = (slug: string): RouteMeta | null => {
  const cs = caseStudies[slug];
  if (!cs) return null;
  return {
    path: `/work/instead/${slug}`,
    title: `${cs.title} — Case study | Neel Sanghvi`,
    description: cs.tagline,
    image: `/og/${slug}.png`,
    imageAlt: `${cs.title}: case study by Neel Sanghvi`,
  };
};

export const allRouteMeta = (): RouteMeta[] =>
  [
    ...Object.keys(workData).map(workMeta),
    ...Object.keys(caseStudies).map(caseStudyMeta),
  ].filter((m): m is RouteMeta => m !== null);
