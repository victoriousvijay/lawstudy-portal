import { Link, useParams } from 'react-router-dom'
import { getSemester } from '../../data/course'
import { getMaterialsForSubject } from '../../data/study-material'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { MaterialAvailabilityBadge } from '../../components/study-material/MaterialAvailabilityBadge'
import { LawSubjectIcon } from '../../components/syllabus/LawSubjectIcon'
import { ChevronRight } from 'lucide-react'

export function SemesterMaterialPage() {
  const { semester: semesterParam } = useParams<{ semester: string }>()
  const semester = getSemester(Number(semesterParam))

  if (!semester) {
    return <EmptyState title="Semester not found" />
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={`Semester ${semester.number} Material`}
        description={`Year ${semester.year} subjects`}
        breadcrumbs={[
          { label: 'Study Material', to: '/study-material' },
          { label: `Semester ${semester.number}` },
        ]}
      />
      <ul className="space-y-2">
        {semester.subjects.map((subject) => {
          const count = getMaterialsForSubject(subject.id).length
          const isAvailable = subject.materialStatus === 'available'
          return (
            <li key={subject.id}>
              <Link
                to={`/study-material/semester/${semester.number}/${subject.slug}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-maroon)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-maroon)]">
                    <LawSubjectIcon subjectName={subject.name} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">{subject.name}</p>
                    {isAvailable && (
                      <p className="text-xs text-[var(--color-muted)]">{count} materials</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MaterialAvailabilityBadge status={subject.materialStatus} />
                  <ChevronRight className="h-4 w-4 text-[var(--color-muted)]" aria-hidden="true" />
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
