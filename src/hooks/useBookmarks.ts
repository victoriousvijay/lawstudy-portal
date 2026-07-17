import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { BookmarkState } from '../types'

const EMPTY_BOOKMARKS: BookmarkState = {
  subjectIds: [],
  unitIds: [],
  materialIds: [],
}

type BookmarkKind = keyof BookmarkState

function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((existing) => existing !== id) : [...ids, id]
}

const KIND_TO_FIELD: Record<'subject' | 'unit' | 'material', BookmarkKind> = {
  subject: 'subjectIds',
  unit: 'unitIds',
  material: 'materialIds',
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage<BookmarkState>(
    STORAGE_KEYS.bookmarks,
    EMPTY_BOOKMARKS,
  )

  const toggleBookmark = useCallback(
    (kind: 'subject' | 'unit' | 'material', id: string) => {
      const field = KIND_TO_FIELD[kind]
      setBookmarks((prev) => ({
        ...prev,
        [field]: toggleId(prev[field], id),
      }))
    },
    [setBookmarks],
  )

  const isBookmarked = useCallback(
    (kind: 'subject' | 'unit' | 'material', id: string) => {
      const field = KIND_TO_FIELD[kind]
      return bookmarks[field].includes(id)
    },
    [bookmarks],
  )

  return { bookmarks, toggleBookmark, isBookmarked }
}
