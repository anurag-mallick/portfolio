# Anurag Mallick, portfolio

A product management portfolio in one scrolling page, plus a lab of browser-based simulators and games.

Live: [GitHub Pages](https://anurag-mallick.github.io/portfolio/) (primary) and [Cloudflare Pages](https://anurag-mallick.pages.dev) (mirror)

## What is on the site

- **One page, four chapters:** payroll and fintech, logistics and commerce, AI and automation, and data and internal tools. Each has its own accent colour, sample product screen, results and projects, and the header follows the chapter being read.
- **Impact chart:** the opening chart shows how much of each problem was left after the work.
- **Project stories:** projects open to show the problem, the approach and the outcome.
- **Process:** how a product moves through discover, decide, ship and measure, with real examples.
- **Resume (`/resume/`):** a printable page, with Word, plain text and JSON Resume downloads.
- **Two hands-on demos:** payroll reconciliation and courier selection, using sample data.
- **Site search:** press `⌘K` or `Ctrl+K` to find roles, projects, skills, articles and demos.
- **Lab (`/apps/`):** 36 browser-based simulators and games with search and categories.
- **Light and dark modes**, keyboard support and reduced-motion support.

### Link straight to a chapter

Add the chapter to the address when applying for a related role:

- Payroll and fintech: https://anurag-mallick.github.io/portfolio/#payroll
- Logistics and commerce: https://anurag-mallick.github.io/portfolio/#logistics
- AI and automation: https://anurag-mallick.github.io/portfolio/#ai
- Data and internal tools: https://anurag-mallick.github.io/portfolio/#data

## Run it

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. The deployment uses Node.js 20.

`npm run lint` checks the code and `npm run build` writes the static site to `out/`.

## Where things are

| To change | Edit |
| --- | --- |
| Name, links, email, resume, main web address | `src/lib/site.ts` |
| Roles and achievements | `src/lib/data/experience.ts` |
| Chapters: names, order, introductions | `src/lib/data/areas.ts` |
| Results, projects, process steps, articles, awards | `src/lib/data/work.ts` |
| Tools and certifications | `src/lib/data/skills.ts` |
| Demos listed in the lab | `src/lib/data/apps.tsx` |
| Demos on the home page | `src/components/home/Reconcile.tsx`, `src/components/home/Dispatch.tsx` |
| Opening chart and sample screens | `src/components/home/ImpactChart.tsx`, `src/components/home/Screen.tsx` |
| Resume summary, skills and dates | `src/lib/data/resume.ts` |
| Home page design | `src/app/home.css`, `src/components/home/` |

## Resume and search data

The resume page, all resume files and the structured data for search engines are generated from `src/lib/data/` at build time, so they always match the site.

- `/anurag-mallick-resume.docx`: single column, standard headings and real bullets, for applicant tracking systems (ATS)
- `/anurag-mallick-resume.txt`: plain text, for application forms
- `/anurag-mallick-resume.json`: [JSON Resume](https://jsonresume.org/) format
- `/llms.txt`: a plain summary for AI search tools
- Schema.org `ProfilePage` and `Person` data on every page

GitHub Pages serves this site from a subfolder, so search engines do not find its sitemap by themselves. Submit `https://anurag-mallick.github.io/portfolio/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

## Contact form

The form delivers through [Web3Forms](https://web3forms.com/) when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is set at build time. For GitHub Pages, add it as a repository secret with that name. Without a key, the form opens the visitor's email app with the message filled in.

## Deployment

Pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`), served from `/portfolio`. The base path and folder-style addresses are set in `next.config.ts`. Do not add `static_site_generator` to the Pages setup step, because it overrides that file.

Security headers in `public/_headers` apply on Cloudflare only, because GitHub Pages does not support custom headers.

Google ads load only on lab pages (`src/app/apps/layout.tsx`).

## Built with

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4 and native CSS nesting, `light-dark()` colours. The lab also uses Three.js, D3, Chart.js and Framer Motion.
