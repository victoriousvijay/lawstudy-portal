import { FilterChips } from '../shared/FilterChips'
import type { MaterialFilters } from '../../types'

interface MaterialFilterBarProps {
  filters: MaterialFilters
  onChange: (next: Partial<MaterialFilters>) => void
  semesterOptions: Array<{ value: string; label: string }>
  subjectOptions: Array<{ value: string; label: string }>
}

const AVAILABILITY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available' },
  { value: 'coming-soon', label: 'Coming Soon' },
]

export function MaterialFilterBar({
  filters,
  onChange,
  semesterOptions,
  subjectOptions,
}: MaterialFilterBarProps) {
  return (
    <div className="space-y-3">
      <FilterChips
        label="Filter by semester"
        options={semesterOptions}
        value={String(filters.semester)}
        onChange={(value) =>
          onChange({ semester: value === 'all' ? 'all' : Number(value) })
        }
      />
      <FilterChips
        label="Filter by subject"
        options={subjectOptions}
        value={filters.subjectId}
        onChange={(value) => onChange({ subjectId: value })}
      />
      <FilterChips
        label="Filter by availability"
        options={AVAILABILITY_OPTIONS}
        value={filters.availability}
        onChange={(value) =>
          onChange({ availability: value as MaterialFilters['availability'] })
        }
      />
    </div>
  )
}
