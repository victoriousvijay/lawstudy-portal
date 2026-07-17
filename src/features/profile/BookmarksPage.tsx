import { Link } from 'react-router-dom'
import { getSubjectById, getSubjectRoute, getUnitById } from '../../data/course'
import { getMaterialById } from '../../data/study-material'
import { useBookmarks } from '../../hooks/useBookmarks'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { BookmarkButton } from '../../components/progress/BookmarkButton'

export function BookmarksPage() {
  const { bookmarks } = useBookmarks()

  const subjects = bookmarks.subjectIds
    .map((id) => getSubjectById(id))
    .filter((subject) => subject !== undefined)
  const units = bookmarks.unitIds
    .map((id) => getUnitById(id))
    .filter((unit) => unit !== undefined)
  const materials = bookmarks.materialIds
    .map((id) => getMaterialById(id))
    .filter((material) => material !== undefined)

  const isEmpty = subjects.length === 0 && units.length === 0 && materials.length === 0

  return (
    <div className="space-y-6">
      <PageHeader title="Bookmarks" description="Subjects, units, and materials you've saved." />

      {isEmpty && (
        <EmptyState
          title="No bookmarks yet"
          description="Tap the bookmark icon on any subject, unit, or material to save it here."
        />
      )}

      {subjects.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-semibold text-[var(--color-ink)]">Subjects</h2>
          <ul className="space-y-2">
            {subjects.map((subject) => (
              <li
                key={subject.id}
                className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3"
              >
                <Link to={getSubjectRoute(subject)} className="text-sm font-medium text-[var(--color-ink)]">
                  {subject.name}
                </Link>
                <BookmarkButton kind="subject" id={subject.id} label={subject.name} size="sm" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {units.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-semibold text-[var(--color-ink)]">Units</h2>
          <ul className="space-y-2">
            {units.map((unit) => {
              const parentSubject = getSubjectById(unit.subjectId)
              return (
                <li
                  key={unit.id}
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3"
                >
                  <Link
                    to={parentSubject ? getSubjectRoute(parentSubject) : '#'}
                    className="text-sm font-medium text-[var(--color-ink)]"
                  >
                    Unit {unit.number} · {unit.title}
                  </Link>
                  <BookmarkButton kind="unit" id={unit.id} label={unit.title} size="sm" />
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {materials.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-semibold text-[var(--color-ink)]">Materials</h2>
          <ul className="space-y-2">
            {materials.map((material) => (
              <li
                key={material.id}
                className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3"
              >
                <Link
                  to={`/study-material/semester/${material.semester}`}
                  className="text-sm font-medium text-[var(--color-ink)]"
                >
                  {material.title}
                </Link>
                <BookmarkButton kind="material" id={material.id} label={material.title} size="sm" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
