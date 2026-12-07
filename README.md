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
- **Links and contact info:** `src/lib/constants.ts`.
- **Social preview image:** `public/og-image.png` (1200×630).

## Deployment

The site is a single-page app. `vercel.json` (Vercel) and `public/_redirects` (Netlify)
send deep links such as `/work/instead` to `index.html`.

## Contact

- Email: neel07sanghvi@gmail.com
- LinkedIn: [neel-sanghvi-f07](https://www.linkedin.com/in/neel-sanghvi-f07/)
- GitHub: [neel07sanghvi](https://github.com/neel07sanghvi)
