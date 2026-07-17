import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getSubjectBySlug } from '../../data/course'
import { getMaterialsForSubject } from '../../data/study-material'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { ComingSoonState } from '../../components/study-material/ComingSoonState'
import { FilePreview } from '../../components/study-material/FilePreview'
import { MaterialAvailabilityBadge } from '../../components/study-material/MaterialAvailabilityBadge'
import { BookmarkButton } from '../../components/progress/BookmarkButton'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { useProgress } from '../../hooks/useProgress'
import { formatFileSize } from '../../utils/format'

export function SubjectMaterialPage() {
  const { semester: semesterParam, subjectSlug } = useParams<{
    semester: string
    subjectSlug: string
  }>()
  const subject = getSubjectBySlug(Number(semesterParam), subjectSlug ?? '')
  const { recordView } = useRecentlyViewed()
  const { isMaterialStudied, markMaterialStudied } = useProgress()

  const materials = subject ? getMaterialsForSubject(subject.id) : []

  useEffect(() => {
    if (subject) {
      recordView(
        'subject',
        subject.id,
        `${subject.name} · Material`,
        `/study-material/semester/${subject.semester}/${subject.slug}`,
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject?.id])

  if (!subject) {
    return <EmptyState title="Subject not found" />
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={`${subject.name} — Study Material`}
        breadcrumbs={[
          { label: 'Study Material', to: '/study-material' },
          { label: `Semester ${subject.semester}`, to: `/study-material/semester/${subject.semester}` },
          { label: subject.name },
        ]}
        actions={<BookmarkButton kind="subject" id={subject.id} label={subject.name} />}
      />

      {subject.materialStatus === 'coming-soon' ? (
        <ComingSoonState subjectName={subject.name} />
      ) : materials.length === 0 ? (
        <EmptyState title="No material uploaded for this subject yet" />
      ) : (
        <div className="space-y-6">
          {materials.map((material) => (
            <div key={material.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{material.title}</p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {material.fileFormat.toUpperCase()}
                    {material.fileSizeBytes && ` · ${formatFileSize(material.fileSizeBytes)}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <MaterialAvailabilityBadge status={material.isAvailable ? 'available' : 'coming-soon'} />
                  <label className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs font-medium text-[var(--color-ink)]">
                    <input
                      type="checkbox"
                      checked={isMaterialStudied(material.id)}
                      onChange={() => markMaterialStudied(material.id)}
                      className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-maroon)]"
                    />
                    Studied
                  </label>
                </div>
              </div>
              <FilePreview material={material} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
