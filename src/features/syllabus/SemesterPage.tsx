import { useParams } from 'react-router-dom'
import { getSemester, getSubjectRoute } from '../../data/course'
import { SubjectCard } from '../../components/syllabus/SubjectCard'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { useProgress } from '../../hooks/useProgress'

export function SemesterPage() {
  const { year, semester: semesterParam } = useParams<{ year: string; semester: string }>()
  const { progress } = useProgress()
  const semester = getSemester(Number(semesterParam))

  if (!semester || String(semester.year) !== year) {
    return (
      <EmptyState
        title="Semester not found"
        description="Check the year and semester number in the URL."
      />
    )
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={`Year ${semester.year} · Semester ${semester.number}`}
        description={semester.courseCode ? `Course code ${semester.courseCode}` : undefined}
        breadcrumbs={[
          { label: 'Syllabus', to: '/syllabus' },
          { label: `Semester ${semester.number}` },
        ]}
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {semester.subjects.map((subject) => {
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
    </div>
  )
}
