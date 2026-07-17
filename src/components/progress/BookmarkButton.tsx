import { Bookmark } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useBookmarks } from '../../hooks/useBookmarks'

interface BookmarkButtonProps {
  kind: 'subject' | 'unit' | 'material'
  id: string
  label: string
  size?: 'sm' | 'md'
}

export function BookmarkButton({ kind, id, label, size = 'md' }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const active = isBookmarked(kind, id)

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove bookmark: ${label}` : `Bookmark ${label}`}
      onClick={() => toggleBookmark(kind, id)}
      className={cn(
        'flex items-center justify-center rounded-full transition-colors',
        size === 'sm' ? 'h-9 w-9' : 'h-11 w-11',
        active
          ? 'text-[var(--color-maroon)]'
          : 'text-[var(--color-muted)] hover:text-[var(--color-maroon)]',
      )}
    >
      <Bookmark
        className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'}
        fill={active ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  )
}
