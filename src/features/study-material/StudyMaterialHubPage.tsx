import { Link } from 'react-router-dom'
import { getAllSemesters } from '../../data/course'
import { getMaterialsForSemester } from '../../data/study-material'
import { PageHeader } from '../../components/shared/PageHeader'
import { MaterialAvailabilityBadge } from '../../components/study-material/MaterialAvailabilityBadge'
import { SourceNotice } from '../../components/shared/SourceNotice'
import { ChevronRight } from 'lucide-react'

export function StudyMaterialHubPage() {
  const semesters = getAllSemesters()

  return (
    <div className="space-y-5">
      <PageHeader
        title="Study Material"
        description="Semester 6 has real uploaded notes today. Other semesters show official syllabus with a Coming Soon status until material is added."
      />

      <ul className="space-y-2">
        {semesters.map((semester) => {
          const materialCount = getMaterialsForSemester(semester.number).length
          const isAvailable = materialCount > 0
          return (
            <li key={semester.id}>
              <Link
                to={`/study-material/semester/${semester.number}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-maroon)]"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    Year {semester.year} · Semester {semester.number}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {semester.subjects.length} subjects
                    {isAvailable && ` · ${materialCount} materials`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <MaterialAvailabilityBadge status={isAvailable ? 'available' : 'coming-soon'} />
                  <ChevronRight className="h-4 w-4 text-[var(--color-muted)]" aria-hidden="true" />
                </div>
              </Link>
            </li>
          )
        })}
      </ul>

      <SourceNotice />
    </div>
  )
}
