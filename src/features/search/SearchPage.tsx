import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { lawCourse } from '../../data/course'
import { allStudyMaterials } from '../../data/study-material'
import { buildSearchIndex, searchRecords } from '../../services/searchIndex'
import { SearchBar } from '../../components/shared/SearchBar'
import { highlightMatch } from '../../utils/highlightMatch'
import { MaterialAvailabilityBadge } from '../../components/study-material/MaterialAvailabilityBadge'
import { EmptyState } from '../../components/shared/EmptyState'
import { PageHeader } from '../../components/shared/PageHeader'
import type { SearchResultType } from '../../types'

const TYPE_LABELS: Record<SearchResultType, string> = {
  subject: 'Subject',
  unit: 'Unit',
  topic: 'Topic',
  material: 'Study Material',
  case: 'Leading Case',
  reading: 'Suggested Reading',
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')

  const index = useMemo(() => buildSearchIndex(lawCourse, allStudyMaterials), [])
  const results = useMemo(() => searchRecords(index, query).slice(0, 50), [index, query])

  const handleChange = (value: string) => {
    setQuery(value)
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Search"
        description="Search subjects, paper codes, units, topics, materials, cases, and readings."
      />

      <SearchBar value={query} onChange={handleChange} />

      {query.trim() === '' ? (
        <EmptyState title="Start typing to search the portal" />
      ) : results.length === 0 ? (
        <EmptyState title={`No results for "${query}"`} />
      ) : (
        <ul className="space-y-2">
          {results.map((result) => (
            <li key={result.id}>
              <Link
                to={result.route}
                className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-maroon)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-blush)] px-2 py-0.5 text-xs font-medium text-[var(--color-maroon-dark)]">
                    {TYPE_LABELS[result.type]}
                  </span>
                  <MaterialAvailabilityBadge status={result.availability} />
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">
                  {highlightMatch(result.title, query)}
                </p>
                {result.subtitle && (
                  <p className="mt-0.5 text-xs text-[var(--color-muted)]">{result.subtitle}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
