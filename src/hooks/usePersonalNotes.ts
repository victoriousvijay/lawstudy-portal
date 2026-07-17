import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { NotableEntityType, PersonalNote } from '../types'

export function usePersonalNotes() {
  const [notes, setNotes] = useLocalStorage<PersonalNote[]>(STORAGE_KEYS.notes, [])

  const getNote = useCallback(
    (entityType: NotableEntityType, entityId: string) =>
      notes.find((note) => note.entityType === entityType && note.entityId === entityId),
    [notes],
  )

  const saveNote = useCallback(
    (entityType: NotableEntityType, entityId: string, content: string) => {
      setNotes((prev) => {
        const existing = prev.find(
          (note) => note.entityType === entityType && note.entityId === entityId,
        )
        const updatedAt = new Date().toISOString()

        if (!content.trim()) {
          return prev.filter(
            (note) => !(note.entityType === entityType && note.entityId === entityId),
          )
        }

        if (existing) {
          return prev.map((note) =>
            note.id === existing.id ? { ...note, content, updatedAt } : note,
          )
        }

        const created: PersonalNote = {
          id: `note-${entityType}-${entityId}-${Date.now()}`,
          entityType,
          entityId,
          content,
          updatedAt,
        }
        return [...prev, created]
      })
    },
    [setNotes],
  )

  return { notes, getNote, saveNote }
}
