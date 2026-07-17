import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import { deleteFile, saveFile } from '../services/fileStorage'
import type { Note, NoteCategory } from '../types'

const DEFAULT_CATEGORIES: NoteCategory[] = [
  { id: 'lecture-notes', label: 'Lecture Notes' },
  { id: 'case-notes', label: 'Case Notes' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'exam-prep', label: 'Exam Prep' },
  { id: 'other', label: 'Other' },
]

export function useNotes() {
  const [notes, setNotes] = useLocalStorage<Note[]>(STORAGE_KEYS.myNotes, [])
  const [categories, setCategories] = useLocalStorage<NoteCategory[]>(
    STORAGE_KEYS.noteCategories,
    DEFAULT_CATEGORIES,
  )

  const createNote = useCallback(
    (input: { title: string; categoryId: string; content: string }) => {
      const now = new Date().toISOString()
      const note: Note = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: input.title,
        categoryId: input.categoryId,
        content: input.content,
        attachmentIds: [],
        createdAt: now,
        updatedAt: now,
      }
      setNotes((prev) => [note, ...prev])
      return note
    },
    [setNotes],
  )

  const updateNote = useCallback(
    (id: string, changes: Partial<Pick<Note, 'title' | 'categoryId' | 'content'>>) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id
            ? { ...note, ...changes, updatedAt: new Date().toISOString() }
            : note,
        ),
      )
    },
    [setNotes],
  )

  const deleteNote = useCallback(
    async (id: string) => {
      const note = notes.find((n) => n.id === id)
      if (note) {
        await Promise.all(note.attachmentIds.map((attachmentId) => deleteFile(attachmentId)))
      }
      setNotes((prev) => prev.filter((n) => n.id !== id))
    },
    [notes, setNotes],
  )

  const addAttachment = useCallback(
    async (noteId: string, file: File) => {
      const meta = await saveFile(file)
      setNotes((prev) =>
        prev.map((note) =>
          note.id === noteId
            ? {
                ...note,
                attachmentIds: [...note.attachmentIds, meta.id],
                updatedAt: new Date().toISOString(),
              }
            : note,
        ),
      )
      return meta
    },
    [setNotes],
  )

  const removeAttachment = useCallback(
    async (noteId: string, attachmentId: string) => {
      await deleteFile(attachmentId)
      setNotes((prev) =>
        prev.map((note) =>
          note.id === noteId
            ? {
                ...note,
                attachmentIds: note.attachmentIds.filter((id) => id !== attachmentId),
                updatedAt: new Date().toISOString(),
              }
            : note,
        ),
      )
    },
    [setNotes],
  )

  const addCategory = useCallback(
    (label: string) => {
      const category: NoteCategory = {
        id: `category-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label,
      }
      setCategories((prev) => [...prev, category])
      return category
    },
    [setCategories],
  )

  return {
    notes,
    categories,
    createNote,
    updateNote,
    deleteNote,
    addAttachment,
    removeAttachment,
    addCategory,
  }
}
