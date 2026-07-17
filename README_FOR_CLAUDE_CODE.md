# Start Here in Claude Code

## Files to Read in Order

1. `CLAUDE.md`
2. `PRD.md`
3. `ARCHITECTURE.md`
4. `DATA_MODEL.md`
5. `CONTENT_IMPORT.md`
6. `IMPLEMENTATION_PLAN.md`
7. `ROUTES.md`
8. `COMPONENTS.md`
9. `TESTING_CHECKLIST.md`

## First Prompt to Claude Code

```text
Read every project planning file in the repository before writing code, especially CLAUDE.md and PRD.md.

Build the LawStudy Portal exactly according to the documents. Start by auditing the current repository, then create a phased implementation checklist in STATUS.md. Use React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, and localStorage unless the repository already has an equivalent compatible stack.

Do not create only a visual mockup. Build the complete working portal with all ten semesters, official subject structure, subject routes, unit accordions, Semester 6 study-material architecture, Coming Soon states for other semesters, search, filters, bookmarks, personal notes, recently viewed items, and progress tracking.

Before making changes, inspect whether this folder exists and is accessible:
C:\Users\KABLEWALA IT\Downloads\LLB Study Material\6th sem notes

If accessible, copy and organize real files into public/study-material/semester-6 and generate a typed manifest. If inaccessible, create the required destination structure and document the exact manual copy step. Never invent study files.

After each phase, run lint, typecheck, tests, and build. Fix issues before continuing. Keep STATUS.md updated.
```
