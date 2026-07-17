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

function semestersForYear(year: number): number[] {
  return [year * 2 - 1, year * 2]
}

export function SyllabusPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { progress } = useProgress()

  const yearFilter = searchParams.get('year') ?? 'all'
  const semesterFilter = searchParams.get('semester') ?? 'all'
  const practicalOnly = searchParams.get('practical') === 'true'

  const subjects = useMemo(() => {
    let list = getAllSubjects()
    if (yearFilter !== 'all') {
      list = list.filter((subject) => String(subject.year) === yearFilter)
    }
    if (yearFilter !== 'all' && semesterFilter !== 'all') {
      list = list.filter((subject) => String(subject.semester) === semesterFilter)
    }
    if (practicalOnly) {
      list = list.filter((subject) => subject.practicalOrClinical)
    }
    return list.sort((a, b) => a.semester - b.semester || (a.paperCode ?? '').localeCompare(b.paperCode ?? ''))
  }, [yearFilter, semesterFilter, practicalOnly])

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
          next.delete('semester')
          setSearchParams(next)
        }}
      />

      {yearFilter !== 'all' && (
        <label className="flex items-center gap-2 text-sm">
          <span className="font-medium text-[var(--color-ink)]">Semester</span>
          <select
            value={semesterFilter}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams)
              if (event.target.value === 'all') next.delete('semester')
              else next.set('semester', event.target.value)
              setSearchParams(next)
            }}
            className="min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-maroon)]"
          >
            <option value="all">All semesters</option>
            {semestersForYear(Number(yearFilter)).map((semester) => (
              <option key={semester} value={semester}>
                Semester {semester}
              </option>
            ))}
          </select>
        </label>
      )}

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
