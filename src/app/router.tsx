import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AppShell } from '../layouts/AppShell'
import { CardSkeleton } from '../components/shared/LoadingSkeleton'
import { BackToTopButton } from '../components/shared/BackToTopButton'
import { InstallPromptBanner } from '../components/shared/InstallPromptBanner'
import { NotFoundPage } from '../components/shared/NotFoundPage'

const DashboardPage = lazy(() =>
  import('../features/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })),
)
const SyllabusPage = lazy(() =>
  import('../features/syllabus/SyllabusPage').then((m) => ({ default: m.SyllabusPage })),
)
const SemesterPage = lazy(() =>
  import('../features/syllabus/SemesterPage').then((m) => ({ default: m.SemesterPage })),
)
const SubjectPage = lazy(() =>
  import('../features/syllabus/SubjectPage').then((m) => ({ default: m.SubjectPage })),
)
const StudyMaterialHubPage = lazy(() =>
  import('../features/study-material/StudyMaterialHubPage').then((m) => ({
    default: m.StudyMaterialHubPage,
  })),
)
const SemesterMaterialPage = lazy(() =>
  import('../features/study-material/SemesterMaterialPage').then((m) => ({
    default: m.SemesterMaterialPage,
  })),
)
const SubjectMaterialPage = lazy(() =>
  import('../features/study-material/SubjectMaterialPage').then((m) => ({
    default: m.SubjectMaterialPage,
  })),
)
const SearchPage = lazy(() =>
  import('../features/search/SearchPage').then((m) => ({ default: m.SearchPage })),
)
const ProfilePage = lazy(() =>
  import('../features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })),
)
const BookmarksPage = lazy(() =>
  import('../features/profile/BookmarksPage').then((m) => ({ default: m.BookmarksPage })),
)
const ProgressPage = lazy(() =>
  import('../features/profile/ProgressPage').then((m) => ({ default: m.ProgressPage })),
)
const NotesPage = lazy(() =>
  import('../features/notes/NotesPage').then((m) => ({ default: m.NotesPage })),
)
const VaultPage = lazy(() =>
  import('../features/vault/VaultPage').then((m) => ({ default: m.VaultPage })),
)
const TasksPage = lazy(() =>
  import('../features/tasks/TasksPage').then((m) => ({ default: m.TasksPage })),
)
const CasesPage = lazy(() =>
  import('../features/cases/CasesPage').then((m) => ({ default: m.CasesPage })),
)
const HandbookPage = lazy(() =>
  import('../features/handbook/HandbookPage').then((m) => ({ default: m.HandbookPage })),
)

function RouteFallback() {
  return (
    <div className="space-y-3">
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </div>
  )
}

export function AppRouter() {
  const location = useLocation()

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route
          index
          element={
            <Suspense fallback={<RouteFallback />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route
          path="syllabus"
          element={
            <Suspense fallback={<RouteFallback />} key={location.search}>
              <SyllabusPage />
            </Suspense>
          }
        />
        <Route
          path="year/:year/semester/:semester"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SemesterPage />
            </Suspense>
          }
        />
        <Route
          path="year/:year/semester/:semester/:subjectSlug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SubjectPage />
            </Suspense>
          }
        />
        <Route
          path="study-material"
          element={
            <Suspense fallback={<RouteFallback />}>
              <StudyMaterialHubPage />
            </Suspense>
          }
        />
        <Route
          path="study-material/semester/:semester"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SemesterMaterialPage />
            </Suspense>
          }
        />
        <Route
          path="study-material/semester/:semester/:subjectSlug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SubjectMaterialPage />
            </Suspense>
          }
        />
        <Route
          path="search"
          element={
            <Suspense fallback={<RouteFallback />}>
              <SearchPage />
            </Suspense>
          }
        />
        <Route
          path="profile"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProfilePage />
            </Suspense>
          }
        />
        <Route
          path="bookmarks"
          element={
            <Suspense fallback={<RouteFallback />}>
              <BookmarksPage />
            </Suspense>
          }
        />
        <Route
          path="progress"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProgressPage />
            </Suspense>
          }
        />
        <Route
          path="notes"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotesPage />
            </Suspense>
          }
        />
        <Route
          path="vault"
          element={
            <Suspense fallback={<RouteFallback />}>
              <VaultPage />
            </Suspense>
          }
        />
        <Route
          path="tasks"
          element={
            <Suspense fallback={<RouteFallback />}>
              <TasksPage />
            </Suspense>
          }
        />
        <Route
          path="cases"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CasesPage />
            </Suspense>
          }
        />
        <Route
          path="handbook"
          element={
            <Suspense fallback={<RouteFallback />}>
              <HandbookPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export function GlobalOverlays() {
  return (
    <>
      <BackToTopButton />
      <InstallPromptBanner />
    </>
  )
}
