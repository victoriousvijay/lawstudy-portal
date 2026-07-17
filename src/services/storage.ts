export interface StorageAdapter {
  get<T>(key: string, fallback: T): T
  set<T>(key: string, value: T): void
  remove(key: string): void
}

class LocalStorageAdapter implements StorageAdapter {
  get<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') return fallback
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return fallback
      return JSON.parse(raw) as T
    } catch {
      return fallback
    }
  }

  set<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage unavailable or quota exceeded — fail silently, state stays in-memory
    }
  }

  remove(key: string): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.removeItem(key)
    } catch {
      // ignore
    }
  }
}

export const storage: StorageAdapter = new LocalStorageAdapter()

export const STORAGE_KEYS = {
  progress: 'lawstudy:v1:progress',
  bookmarks: 'lawstudy:v1:bookmarks',
  notes: 'lawstudy:v1:notes',
  recent: 'lawstudy:v1:recent',
  lastOpened: 'lawstudy:v1:last-opened',
  filters: 'lawstudy:v1:filters',
  theme: 'lawstudy:v1:theme',
  myNotes: 'lawstudy:v1:my-notes',
  noteCategories: 'lawstudy:v1:note-categories',
  vault: 'lawstudy:v1:vault',
  tasks: 'lawstudy:v1:tasks',
  caseBriefs: 'lawstudy:v1:case-briefs',
} as const
