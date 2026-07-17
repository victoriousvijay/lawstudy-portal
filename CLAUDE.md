# CLAUDE.md — LawStudy Portal

## Project Mission

Build a polished, mobile-first B.A. LL.B. academic portal named **LawStudy Portal**.

This is a functional student dashboard, not a marketing website.

## Mandatory Sources

1. Use the provided official B.A. LL.B. syllabus PDF as the authoritative source for semester structure, subject names, paper codes, units, topics, readings, examination details, and practical or clinical papers.
2. Use actual files from the Semester 6 study-material folder when accessible.
3. Never invent official syllabus content or fake downloadable material.

## Non-Negotiable Product Rules

- Course: B.A. LL.B. Five-Year Integrated Course
- Total years: 5
- Total semesters: 10
- Semester 6 study material is available now
- All other semesters show syllabus plus Coming Soon material states
- Mobile-first at 360px
- No dead buttons
- No lorem ipsum
- No fake PDFs
- No hardcoded Windows paths in runtime code
- Use structured TypeScript data
- Use localStorage for progress, bookmarks, notes, filters, recently viewed, and last opened content
- Must be deployable to Vercel

## Preferred Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide React
- Framer Motion only for subtle transitions

Do not switch stack unless there is a strong technical reason.

## Working Method

1. Read `PRD.md` completely.
2. Read `ARCHITECTURE.md`.
3. Read `DATA_MODEL.md`.
4. Read `CONTENT_IMPORT.md`.
5. Read `IMPLEMENTATION_PLAN.md`.
6. Implement in phases.
7. Run lint, typecheck, build, and tests after every meaningful phase.
8. Fix all errors before moving to the next phase.
9. Never delete working functionality to hide an error.
10. Keep a short progress log in `STATUS.md`.

## UI Rules

- Professional legal-academic appearance
- Deep maroon and white visual system
- Minimal shadows
- No glassmorphism overload
- No heavy gradients
- No decorative animations
- 44px minimum touch targets
- Sticky mobile header
- Fixed mobile bottom navigation
- Desktop sidebar
- Accessible accordions
- Clear empty states
- Coming Soon must be visually different from Available

## Data Rules

- All syllabus content belongs in `src/data/`
- No repeated hardcoded syllabus objects inside components
- Every subject needs a stable id
- Every unit needs a stable id
- Every material needs a stable id
- Use slugs consistently
- Preserve original filenames for imported materials
- Never expose absolute local file paths

## Semester 6 Material Rules

Source folder when accessible:
`C:\Users\KABLEWALA IT\Downloads\LLB Study Material\6th sem notes`

Destination:
`public/study-material/semester-6/`

Expected subject folders:
- jurisprudence
- labour-industrial-laws-2
- family-law-2
- public-international-law-2
- law-of-crimes-ipc-1

If the source folder is inaccessible:
- Create the destination folder structure
- Create `src/data/study-material/semester-6-materials.ts`
- Add an empty manifest with clear TODO comments
- Do not fabricate files
- Document exactly what the user must copy

## Required Routes

- `/`
- `/syllabus`
- `/study-material`
- `/search`
- `/profile`
- `/year/:year/semester/:semester`
- `/year/:year/semester/:semester/:subjectSlug`
- `/study-material/semester/:semester`
- `/study-material/semester/:semester/:subjectSlug`

## Required Components

- MobileHeader
- DesktopSidebar
- BottomNavigation
- AcademicYearSelector
- SemesterSelector
- SubjectCard
- LawSubjectIcon
- SearchBar
- FilterChips
- UnitAccordion
- TopicChecklist
- StudyMaterialCard
- MaterialAvailabilityBadge
- ComingSoonState
- FilePreview
- DownloadButton
- ProgressRing
- ProgressBar
- BookmarkButton
- PersonalNotes
- SourceNotice
- RecentlyViewedList
- ContinueStudyingCard
- BackToTopButton
- EmptyState
- LoadingSkeleton

## Persistence Keys

Use versioned keys:
- `lawstudy:v1:progress`
- `lawstudy:v1:bookmarks`
- `lawstudy:v1:notes`
- `lawstudy:v1:recent`
- `lawstudy:v1:last-opened`
- `lawstudy:v1:filters`
- `lawstudy:v1:theme`

## Quality Gates

Before declaring completion:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Also manually verify:
- 360px mobile width
- No horizontal overflow
- Navigation works
- Back navigation works
- Filters persist
- Accordions are keyboard accessible
- Search highlights matches
- PDF open and download work for real files
- Disabled actions are truly disabled
- Vercel build succeeds

## Do Not Do

- Do not create a marketing hero page
- Do not use random stock photos
- Do not invent case laws
- Do not invent study notes
- Do not embed huge syllabus objects in JSX
- Do not expose local machine paths
- Do not hide errors with `any`
- Do not disable TypeScript strict mode
- Do not leave console errors
- Do not stop after creating only a dashboard mockup
