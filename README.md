# Vrinda LLB Study Portal

B.A. LL.B. Academic Companion — a mobile-first academic portal covering the complete
official ten-semester B.A. LL.B. Five-Year Integrated Course syllabus (Dr. Bhimrao
Ambedkar Law University, Jaipur, 2023–24 revised syllabus), with real study material for
Semester 6 and structured "Coming Soon" states for every other semester.

## Stack

React 19 · TypeScript (strict) · Vite · React Router · Tailwind CSS v4 · Lucide React ·
localStorage persistence.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run lint       # eslint
npm run typecheck  # tsc -b
npm run test       # vitest
npm run build       # production build
```

## Project structure

```text
src/
  app/            router, providers, root App component
  components/     reusable, data-driven UI components
  data/           course.ts (assembled syllabus) + per-semester data + study material manifest
  features/       route-level pages, grouped by feature
  hooks/          localStorage-backed persistence hooks
  layouts/        AppShell (nav + responsive layout)
  services/       storage adapter, search index
  types/          shared TypeScript interfaces
public/
  study-material/semester-6/   real Semester 6 notes, served statically
```

## Data rules

- All syllabus content lives in `src/data/years/semester-N.ts`, one file per semester,
  extracted verbatim from the official syllabus — nothing is invented.
- Semester 6 is the only semester with `materialStatus: 'available'`; every other
  semester is `'coming-soon'` by design (see `PRD.md` / `CLAUDE.md` in the planning
  docs for the full product spec).
- Study material metadata lives in `src/data/study-material/semester-6-materials.ts` and
  points at real files under `public/study-material/semester-6/`.

## Deployment

Configured for Vercel out of the box (`vercel.json` adds the SPA rewrite so deep links
like `/year/3/semester/6/jurisprudence` resolve correctly). Build command: `npm run build`,
output directory: `dist`.

> Note: the Semester 6 PDFs are large (~165 MB total) and are committed to the repo as
> real files per the product requirements. If repo size becomes a concern, consider
> Git LFS or moving them to external object storage and updating `filePath` in the
> manifest accordingly.
