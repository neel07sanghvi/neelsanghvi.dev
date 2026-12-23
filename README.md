# Neel Sanghvi — Portfolio

Personal portfolio of Neel Sanghvi, AI Systems Engineer.
Live at [neelsanghvi.dev](https://neelsanghvi.dev/).

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS
- Framer Motion (animations) and Lenis (smooth scrolling); both respect the OS "reduce motion" setting
- Self-hosted fonts via Fontsource
- Contact form submits to Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`)

## Getting started

```sh
npm install
npm run dev       # http://localhost:8080
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Updating content

- **Resume:** replace `public/resume.pdf`.
- **Experience detail pages:** `src/pages/WorkDetail.tsx`.
- **Case studies:** `src/data/caseStudies.ts` (`pitch` and `summary` are the short version shown first).
- **Homepage demo:** script in `src/data/demo.ts`, small diagrams in `src/data/flows.ts`.
- **Links and contact info:** `src/lib/constants.ts`.
- **Social preview images:** `public/og-image.png` and `public/og/<case-study>.png` (1200×630).
- **Page titles and descriptions:** `src/data/routeMeta.ts`.

## Deployment

Hosted on Cloudflare Pages (build command `npm run build`, output `dist`).

- The build writes a static HTML file per page (`dist/work/instead.html`,
  `dist/work/instead/eval-platform.html`, …) with that page's own title, description and
  preview image, so link previews and search engines see the right metadata. Flat `.html`
  files let Pages serve `/work/instead` directly, without redirecting to a trailing slash.
- Any other path falls back to `index.html` automatically (Pages does this when there is no
  top-level `404.html`).
- `public/_headers` gives the hashed files in `/assets` a one-year immutable cache.

## Contact

- Email: neel07sanghvi@gmail.com
- LinkedIn: [neel-sanghvi-f07](https://www.linkedin.com/in/neel-sanghvi-f07/)
- GitHub: [neel07sanghvi](https://github.com/neel07sanghvi)
