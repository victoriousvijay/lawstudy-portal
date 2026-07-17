import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSubjectBySlug } from '../../data/course'
import { getMaterialsForSubject } from '../../data/study-material'
import { UnitAccordion } from '../../components/syllabus/UnitAccordion'
import { StudyMaterialCard } from '../../components/study-material/StudyMaterialCard'
import { ComingSoonState } from '../../components/study-material/ComingSoonState'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { PersonalNotes } from '../../components/progress/PersonalNotes'
import { BookmarkButton } from '../../components/progress/BookmarkButton'
import { ProgressBar } from '../../components/progress/ProgressBar'
import { useProgress } from '../../hooks/useProgress'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { cn } from '../../utils/cn'

const TABS = ['Syllabus', 'Study Material', 'Readings', 'Cases', 'Notes'] as const
type Tab = (typeof TABS)[number]

export function SubjectPage() {
  const { year, semester: semesterParam, subjectSlug } = useParams<{
    year: string
    semester: string
    subjectSlug: string
  }>()
  const [activeTab, setActiveTab] = useState<Tab>('Syllabus')
  const { progress } = useProgress()
  const { recordView } = useRecentlyViewed()

  const subject = getSubjectBySlug(Number(semesterParam), subjectSlug ?? '')

  useEffect(() => {
    if (subject) {
      recordView(
        'subject',
        subject.id,
        subject.name,
        `/year/${subject.year}/semester/${subject.semester}/${subject.slug}`,
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject?.id])

  if (!subject || String(subject.year) !== year) {
    return <EmptyState title="Subject not found" description="Check the URL and try again." />
  }

  const materials = getMaterialsForSubject(subject.id)
  const completedUnits = subject.units.filter((unit) =>
    progress.completedUnitIds.includes(unit.id),
  ).length

  return (
    <div className="space-y-5">
      <PageHeader
        title={subject.name}
        description={[subject.paperCode && `Paper ${subject.paperCode}`, `Semester ${subject.semester}`]
          .filter(Boolean)
          .join(' · ')}
        breadcrumbs={[
          { label: 'Syllabus', to: '/syllabus' },
          { label: `Semester ${subject.semester}`, to: `/year/${subject.year}/semester/${subject.semester}` },
          { label: subject.name },
        ]}
        actions={<BookmarkButton kind="subject" id={subject.id} label={subject.name} />}
      />

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--color-border)] p-4 text-sm md:grid-cols-4">
        {subject.credits && (
          <div>
            <p className="text-[var(--color-muted)]">Credits</p>
            <p className="font-semibold text-[var(--color-ink)]">{subject.credits}</p>
          </div>
        )}
        {subject.maxMarks && (
          <div>
            <p className="text-[var(--color-muted)]">Max marks</p>
            <p className="font-semibold text-[var(--color-ink)]">{subject.maxMarks}</p>
          </div>
        )}
        {subject.examDurationHours && (
          <div>
            <p className="text-[var(--color-muted)]">Exam duration</p>
            <p className="font-semibold text-[var(--color-ink)]">{subject.examDurationHours} hrs</p>
          </div>
        )}
        <div>
          <p className="text-[var(--color-muted)]">Units</p>
          <p className="font-semibold text-[var(--color-ink)]">{subject.units.length}</p>
        </div>
      </div>

      <ProgressBar
        value={completedUnits}
        max={subject.units.length}
        label={`${completedUnits} of ${subject.units.length} units complete`}
      />

      <div role="tablist" aria-label="Subject sections" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-[var(--color-border)]">
        {TABS.map((tab) => (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'min-h-11 shrink-0 border-b-2 px-3 text-sm font-medium',
              activeTab === tab
                ? 'border-[var(--color-maroon)] text-[var(--color-maroon)]'
                : 'border-transparent text-[var(--color-muted)]',
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Syllabus' && (
        <div className="space-y-3">
          {subject.objective && (
            <p className="rounded-lg bg-[var(--color-blush)] p-3 text-sm text-[var(--color-navy)]">
              {subject.objective}
            </p>
          )}
          {subject.units.map((unit) => (
            <UnitAccordion key={unit.id} unit={unit} />
          ))}
        </div>
      )}

      {activeTab === 'Study Material' &&
        (subject.materialStatus === 'coming-soon' ? (
          <ComingSoonState subjectName={subject.name} />
        ) : materials.length === 0 ? (
          <EmptyState title="No material uploaded for this subject yet" />
        ) : (
          <div className="space-y-3">
            {materials.map((material) => (
              <StudyMaterialCard
                key={material.id}
                material={material}
                to={`/study-material/semester/${subject.semester}/${subject.slug}`}
              />
            ))}
          </div>
        ))}

      {activeTab === 'Readings' &&
        (subject.readings && subject.readings.length > 0 ? (
          <ul className="space-y-2">
            {subject.readings.map((reading) => (
              <li key={reading.id} className="rounded-lg border border-[var(--color-border)] p-3 text-sm text-[var(--color-ink)]">
                {reading.citation}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No suggested readings listed for this subject" />
        ))}

      {activeTab === 'Cases' &&
        (subject.leadingCases && subject.leadingCases.length > 0 ? (
          <ul className="space-y-2">
            {subject.leadingCases.map((leadingCase) => (
              <li key={leadingCase.id} className="rounded-lg border border-[var(--color-border)] p-3 text-sm">
                <p className="font-medium text-[var(--color-ink)]">{leadingCase.title}</p>
                {leadingCase.citation && (
                  <p className="text-[var(--color-muted)]">{leadingCase.citation}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No leading cases listed for this subject" />
        ))}

      {activeTab === 'Notes' && (
        <PersonalNotes key={subject.id} entityType="subject" entityId={subject.id} />
      )}
    </div>
  )
}
