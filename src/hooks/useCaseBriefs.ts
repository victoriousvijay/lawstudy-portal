import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { CaseBrief } from '../types'

export function useCaseBriefs() {
  const [briefs, setBriefs] = useLocalStorage<CaseBrief[]>(STORAGE_KEYS.caseBriefs, [])

  const getBrief = useCallback(
    (caseId: string) => briefs.find((brief) => brief.caseId === caseId),
    [briefs],
  )

  const saveBrief = useCallback(
    (caseId: string, content: string) => {
      setBriefs((prev) => {
        const updatedAt = new Date().toISOString()
        if (!content.trim()) {
          return prev.filter((brief) => brief.caseId !== caseId)
        }
        const existing = prev.find((brief) => brief.caseId === caseId)
        if (existing) {
          return prev.map((brief) =>
            brief.caseId === caseId ? { ...brief, content, updatedAt } : brief,
          )
        }
        return [...prev, { caseId, content, updatedAt }]
      })
    },
    [setBriefs],
  )

  return { briefs, getBrief, saveBrief }
}
