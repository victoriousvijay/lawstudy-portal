import { Info } from 'lucide-react'

export function SourceNotice() {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-[var(--color-blush)] px-3 py-2 text-xs text-[var(--color-navy)]">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <p>
        Syllabus content is sourced from the official B.A. LL.B. syllabus of Dr.
        Bhimrao Ambedkar Law University, Jaipur (2023–24, revised). Always confirm
        against the latest university notification before exams.
      </p>
    </div>
  )
}
