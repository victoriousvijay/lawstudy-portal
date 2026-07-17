import { Clock } from 'lucide-react'

export function ComingSoonState({ subjectName }: { subjectName: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-[var(--color-coming-soon-border)] bg-[var(--color-coming-soon)]/40 px-6 py-10 text-center">
      <Clock className="h-7 w-7 text-[var(--color-coming-soon-text)]" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold text-[var(--color-ink)]">
          Study material coming soon
        </p>
        <p className="mt-1 max-w-sm text-sm text-[var(--color-muted)]">
          Notes and materials for {subjectName} are not uploaded yet. The official
          syllabus below is available to browse in the meantime — bookmark this
          subject to come back once material is added.
        </p>
      </div>
    </div>
  )
}
