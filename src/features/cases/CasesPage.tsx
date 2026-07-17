import { useId, useMemo, useState } from 'react'
import { ChevronDown, ExternalLink, Gavel, Sparkles } from 'lucide-react'
import { getAllLeadingCases } from '../../data/course'
import { caseSummaries } from '../../data/caseSummaries'
import { PageHeader } from '../../components/shared/PageHeader'
import { SearchBar } from '../../components/shared/SearchBar'
import { FilterChips } from '../../components/shared/FilterChips'
import { EmptyState } from '../../components/shared/EmptyState'
import { useCaseBriefs } from '../../hooks/useCaseBriefs'
import { cn } from '../../utils/cn'
import type { LawSubject, LeadingCase } from '../../types'

const SEMESTER_OPTIONS = [
  { value: 'all', label: 'All semesters' },
  ...Array.from({ length: 10 }, (_, i) => ({ value: String(i + 1), label: `Semester ${i + 1}` })),
]

function CaseCard({ leadingCase, subject }: { leadingCase: LeadingCase; subject: LawSubject }) {
  const [open, setOpen] = useState(false)
  const { getBrief, saveBrief } = useCaseBriefs()
  const panelId = useId()
  const summary = caseSummaries[leadingCase.title]
  const brief = getBrief(leadingCase.id)
  const [draft, setDraft] = useState(brief?.content ?? '')

  const searchUrl = `https://indiankanoon.org/search/?formInput=${encodeURIComponent(leadingCase.title)}`

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 w-full items-start justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-[var(--color-ink)]">
            {leadingCase.title}
          </span>
          {leadingCase.citation && (
            <span className="mt-0.5 block text-xs text-[var(--color-muted)]">
              {leadingCase.citation}
            </span>
          )}
          <span className="mt-1 block text-xs text-[var(--color-maroon-dark)]">
            {subject.name} · Semester {subject.semester}
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="space-y-3 border-t border-[var(--color-border)] px-4 py-3">
          {summary ? (
            <div className="rounded-lg bg-[var(--color-blush)] p-3 text-sm text-[var(--color-navy)]">
              <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-maroon-dark)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI-generated summary — verify before exams
              </p>
              <p>{summary}</p>
            </div>
          ) : (
            <p className="text-xs text-[var(--color-muted)]">
              No summary available for this case yet — add your own brief below, or look it up.
            </p>
          )}

          <a
            href={searchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-maroon)]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Search this case on Indian Kanoon
          </a>

          <div>
            <label
              htmlFor={`brief-${leadingCase.id}`}
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
            >
              Your case brief
            </label>
            <textarea
              id={`brief-${leadingCase.id}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => saveBrief(leadingCase.id, draft)}
              rows={3}
              placeholder="Facts, issue, holding, ratio — in your own words from class."
              className="w-full rounded-lg border border-[var(--color-border)] p-2.5 text-sm focus:border-[var(--color-maroon)]"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export function CasesPage() {
  const allCases = useMemo(() => getAllLeadingCases(), [])
  const [query, setQuery] = useState('')
  const [semesterFilter, setSemesterFilter] = useState('all')

  const visibleCases = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return allCases.filter(({ case: leadingCase, subject }) => {
      if (semesterFilter !== 'all' && String(subject.semester) !== semesterFilter) return false
      if (!normalizedQuery) return true
      return (
        leadingCase.title.toLowerCase().includes(normalizedQuery) ||
        (leadingCase.citation ?? '').toLowerCase().includes(normalizedQuery) ||
        subject.name.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [allCases, query, semesterFilter])

  return (
    <div className="space-y-5">
      <PageHeader
        title="Cases"
        description={`All ${allCases.length} leading cases from the official syllabus, with your own case briefs.`}
      />

      <SearchBar value={query} onChange={setQuery} placeholder="Search case name or citation…" />
      <FilterChips
        label="Filter by semester"
        options={SEMESTER_OPTIONS}
        value={semesterFilter}
        onChange={setSemesterFilter}
      />

      {visibleCases.length === 0 ? (
        <EmptyState icon={Gavel} title="No cases match your search" />
      ) : (
        <div className="space-y-2">
          {visibleCases.map(({ case: leadingCase, subject }) => (
            <CaseCard key={leadingCase.id} leadingCase={leadingCase} subject={subject} />
          ))}
        </div>
      )}
    </div>
  )
}
