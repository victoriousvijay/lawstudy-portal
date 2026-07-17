import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { NotableEntityType, RecentItem } from '../types'

const MAX_RECENT_ITEMS = 15

export function useRecentlyViewed() {
  const [recentItems, setRecentItems] = useLocalStorage<RecentItem[]>(
    STORAGE_KEYS.recent,
    [],
  )

  const recordView = useCallback(
    (entityType: NotableEntityType, entityId: string, title: string, route: string) => {
      setRecentItems((prev) => {
        const withoutExisting = prev.filter(
          (item) => !(item.entityType === entityType && item.entityId === entityId),
        )
        const item: RecentItem = {
          id: `recent-${entityType}-${entityId}`,
          entityType,
          entityId,
          title,
          route,
          viewedAt: new Date().toISOString(),
        }
        return [item, ...withoutExisting].slice(0, MAX_RECENT_ITEMS)
      })
    },
    [setRecentItems],
  )

  return { recentItems, recordView }
}
