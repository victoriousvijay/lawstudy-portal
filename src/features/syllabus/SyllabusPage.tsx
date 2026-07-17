import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getAllSubjects, getSubjectRoute } from '../../data/course'
import { SubjectCard } from '../../components/syllabus/SubjectCard'
import { FilterChips } from '../../components/shared/FilterChips'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { useProgress } from '../../hooks/useProgress'

const YEAR_OPTIONS = [
  { value: 'all', label: 'All years' },
  ...[1, 2, 3, 4, 5].map((year) => ({ value: String(year), label: `Year ${year}` })),
]

export function SyllabusPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { progress } = useProgress()

  const yearFilter = searchParams.get('year') ?? 'all'
  const practicalOnly = searchParams.get('practical') === 'true'

  const subjects = useMemo(() => {
    let list = getAllSubjects()
    if (yearFilter !== 'all') {
      list = list.filter((subject) => String(subject.year) === yearFilter)
    }
    if (practicalOnly) {
      list = list.filter((subject) => subject.practicalOrClinical)
    }
    return list.sort((a, b) => a.semester - b.semester || (a.paperCode ?? '').localeCompare(b.paperCode ?? ''))
  }, [yearFilter, practicalOnly])

  return (
    <div className="space-y-5">
      <PageHeader
        title="Syllabus"
        description="Browse the complete official B.A. LL.B. syllabus by year and semester."
      />

      <FilterChips
        label="Filter by year"
        options={YEAR_OPTIONS}
        value={yearFilter}
        onChange={(value) => {
          const next = new URLSearchParams(searchParams)
          if (value === 'all') next.delete('year')
          else next.set('year', value)
          setSearchParams(next)
        }}
      />

      {subjects.length === 0 ? (
        <EmptyState title="No subjects match these filters" />
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {subjects.map((subject) => {
            const completed = subject.units.filter((unit) =>
              progress.completedUnitIds.includes(unit.id),
            ).length
            return (
              <SubjectCard
                key={subject.id}
                subject={subject}
                to={getSubjectRoute(subject)}
                completedUnits={completed}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
