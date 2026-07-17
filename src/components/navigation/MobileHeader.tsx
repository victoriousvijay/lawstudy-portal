import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Scale, Search } from 'lucide-react'

interface MobileHeaderProps {
  title?: string
  showBack?: boolean
}

export function MobileHeader({ title = 'Vrinda LLB Study Portal', showBack = false }: MobileHeaderProps) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 px-4 backdrop-blur md:hidden">
      {showBack ? (
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-11 w-11 shrink-0 -ml-2 items-center justify-center rounded-full text-[var(--color-ink)] active:bg-[var(--color-blush)]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : (
        <Scale
          className="h-6 w-6 shrink-0 text-[var(--color-maroon)]"
          aria-hidden="true"
        />
      )}
      <h1 className="min-w-0 flex-1 truncate text-base font-semibold text-[var(--color-ink)]">
        {title}
      </h1>
      <button
        type="button"
        onClick={() => navigate('/search')}
        aria-label="Search"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-ink)] active:bg-[var(--color-blush)]"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
      </button>
    </header>
  )
}
