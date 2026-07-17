import { cn } from '../../utils/cn'

export interface FilterChipOption {
  value: string
  label: string
}

interface FilterChipsProps {
  label: string
  options: FilterChipOption[]
  value: string
  onChange: (value: string) => void
}

export function FilterChips({ label, options, value, onChange }: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0"
    >
      {options.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              'min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors',
              isActive
                ? 'border-[var(--color-maroon)] bg-[var(--color-maroon)] text-white'
                : 'border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-maroon)]',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
