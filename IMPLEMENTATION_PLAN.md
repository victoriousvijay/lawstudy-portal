# Implementation Plan

## Phase 1 — Foundation

- Initialize Vite React TypeScript app
- Install Tailwind CSS
- Install React Router
- Install Lucide React
- Add strict TypeScript
- Add ESLint and Prettier
- Create base folder structure
- Add design tokens

Deliverable: app boots with responsive shell.

## Phase 2 — Data Layer

- Add course, year, semester, subject, unit types
- Add all ten semesters
- Add all official subject names and paper codes
- Add unit/topic content from syllabus
- Add Semester 6 material manifest type

Deliverable: structured course data available through helper functions.

## Phase 3 — App Shell

- MobileHeader
- BottomNavigation
- DesktopSidebar
- Responsive layout
- Theme support
- Page container and breadcrumbs

Deliverable: complete navigation on mobile and desktop.

## Phase 4 — Dashboard

- Greeting and current course
- Semester 6 progress card
- Subject cards
- Continue Studying
- Recently viewed
- Bookmarks
- Recently added materials
- Coming soon overview

Deliverable: functional dashboard.

## Phase 5 — Syllabus Browser

- Year filters
- Semester filters
- Subject filters
- Completion filters
- Sort controls
- Semester pages
- Subject pages
- Unit accordions
- Topic checklist

Deliverable: all syllabus content browsable.

## Phase 6 — Study Material

- Study Material hub
- Semester and subject filters
- Material cards
- Availability badges
- Preview handling
- Download handling
- Coming Soon cards
- Missing-file fallback

Deliverable: Semester 6 material experience.

## Phase 7 — Persistence

- Progress hook
- Bookmark hook
- Personal notes hook
- Recently viewed hook
- Filter persistence
- Last opened content

Deliverable: state survives refresh.

## Phase 8 — Search

- Generate search index
- Search field
- Result grouping
- Keyword highlighting
- Direct navigation
- Availability labels

Deliverable: global search.

## Phase 9 — Accessibility and Polish

- Keyboard navigation
- Focus states
- ARIA attributes
- Mobile overflow testing
- Loading skeletons
- Empty states
- Back-to-top button
- Dark mode refinement

Deliverable: polished production UI.

## Phase 10 — Quality and Deployment

- Unit tests for helpers
- Component tests for accordions and filters
- Build verification
- Vercel configuration
- README setup instructions
- Final manual QA

Deliverable: deployable app.
