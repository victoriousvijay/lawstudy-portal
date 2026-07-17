# Architecture

## 1. Frontend Architecture

Use a feature-oriented React architecture.

```text
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  components/
    navigation/
    syllabus/
    study-material/
    progress/
    shared/
  data/
    course.ts
    years/
    study-material/
  features/
    dashboard/
    syllabus/
    study-material/
    search/
    profile/
  hooks/
  layouts/
  services/
  stores/
  types/
  utils/
```

## 2. Routing

Use React Router with nested layouts.

- AppShell
  - Dashboard
  - Syllabus
  - Study Material
  - Search
  - Profile
  - Semester page
  - Subject page

Mobile uses bottom navigation. Desktop uses sidebar.

## 3. State Management

Use lightweight React state plus small custom hooks.

Recommended hooks:
- `useProgress`
- `useBookmarks`
- `usePersonalNotes`
- `useRecentlyViewed`
- `usePersistentFilters`
- `useTheme`

A heavy global state library is not required initially.

## 4. Persistence

Create a storage abstraction:

```ts
interface StorageAdapter {
  get<T>(key: string, fallback: T): T;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
}
```

Initial implementation: localStorage.

Future implementation: Supabase.

## 5. Search Architecture

Build a normalized in-memory search index generated from:
- subjects
- units
- topics
- readings
- leading cases
- study materials

Each search record should contain:
- id
- title
- subtitle
- body
- type
- year
- semester
- subjectId
- unitId
- route
- availability

Use simple normalized text matching first. Add Fuse.js only if needed.

## 6. Study Material Architecture

Public files are stored under:
`public/study-material/semester-6/`

Metadata is stored in:
`src/data/study-material/semester-6-materials.ts`

Frontend must never enumerate filesystem directories at runtime. Use a generated manifest.

## 7. Error Handling

Required states:
- loading
- empty
- unavailable
- unsupported preview
- missing file
- corrupt file
- route not found

## 8. Performance

- Lazy-load route pages
- Avoid loading all previews at once
- Use memoized search index
- Use lightweight icons
- Avoid large animation bundles
- Keep material metadata small

## 9. Accessibility

- Semantic landmarks
- Proper heading order
- ARIA-expanded on accordions
- Keyboard-operable filters
- Visible focus states
- Accessible labels for icon-only buttons
