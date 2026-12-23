# Anurag Mallick, portfolio

A product manager's career drawn as an interactive metro map, plus a lab of browser-based simulators and games.

Live: [GitHub Pages](https://anurag-mallick.github.io/portfolio/) (primary) and [Cloudflare Pages](https://anurag-mallick.pages.dev) (mirror)

## Run it

```bash
npm ci
npm run dev
```

`npm run lint` checks the code and `npm run build` writes the static site to `out/`.

## Where things are

| To change | Edit |
| --- | --- |
| Name, links, email, resume, main web address | `src/lib/site.ts` |
| Roles and achievements | `src/lib/data/experience.ts` |
| Map stations, lines and topic filters | `src/lib/data/journey.ts` |
| Results, projects, articles, awards | `src/lib/data/work.ts` |
| Skills and certifications | `src/lib/data/skills.ts` |
| Demos listed in the lab | `src/lib/data/apps.tsx` |
| Home page design | `src/app/home.css`, `src/components/home/` |

## Contact form

The form delivers through [Web3Forms](https://web3forms.com/) when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is set at build time. For GitHub Pages, add it as a repository secret with that name. Without a key, the form opens the visitor's email app with the message filled in.

## Deployment

Pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`), served from `/portfolio`. Security headers in `public/_headers` apply on Cloudflare only, because GitHub Pages does not support custom headers.

## Built with

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4 and native CSS nesting, `light-dark()` colours. The lab also uses Three.js, D3, Chart.js and Framer Motion.
