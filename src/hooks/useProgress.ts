import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { ProgressState } from '../types'

const EMPTY_PROGRESS: ProgressState = {
  completedTopicIds: [],
  completedUnitIds: [],
  studiedMaterialIds: [],
}

function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((existing) => existing !== id) : [...ids, id]
}

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<ProgressState>(
    STORAGE_KEYS.progress,
    EMPTY_PROGRESS,
  )

  const toggleTopic = useCallback(
    (topicId: string) => {
      setProgress((prev) => ({
        ...prev,
        completedTopicIds: toggleId(prev.completedTopicIds, topicId),
      }))
    },
    [setProgress],
  )

  const toggleUnit = useCallback(
    (unitId: string) => {
      setProgress((prev) => ({
        ...prev,
        completedUnitIds: toggleId(prev.completedUnitIds, unitId),
      }))
    },
    [setProgress],
  )

  const markMaterialStudied = useCallback(
    (materialId: string) => {
      setProgress((prev) => ({
        ...prev,
        studiedMaterialIds: toggleId(prev.studiedMaterialIds, materialId),
      }))
    },
    [setProgress],
  )

  const isTopicComplete = useCallback(
    (topicId: string) => progress.completedTopicIds.includes(topicId),
    [progress.completedTopicIds],
  )

  const isUnitComplete = useCallback(
    (unitId: string) => progress.completedUnitIds.includes(unitId),
    [progress.completedUnitIds],
  )

  const isMaterialStudied = useCallback(
    (materialId: string) => progress.studiedMaterialIds.includes(materialId),
    [progress.studiedMaterialIds],
  )

  return {
    progress,
    toggleTopic,
    toggleUnit,
    markMaterialStudied,
    isTopicComplete,
    isUnitComplete,
    isMaterialStudied,
  }
}
