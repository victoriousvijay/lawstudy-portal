import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import { deleteFile, saveFile } from '../services/fileStorage'
import type { VaultItem, VaultItemType } from '../types'

export function useVault() {
  const [items, setItems] = useLocalStorage<VaultItem[]>(STORAGE_KEYS.vault, [])

  const createItem = useCallback(
    (input: {
      type: VaultItemType
      title: string
      username?: string
      password?: string
      url?: string
      notes?: string
    }) => {
      const now = new Date().toISOString()
      const item: VaultItem = {
        id: `vault-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        attachmentIds: [],
        createdAt: now,
        updatedAt: now,
        ...input,
      }
      setItems((prev) => [item, ...prev])
      return item
    },
    [setItems],
  )

  const updateItem = useCallback(
    (
      id: string,
      changes: Partial<
        Pick<VaultItem, 'title' | 'username' | 'password' | 'url' | 'notes'>
      >,
    ) => {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, ...changes, updatedAt: new Date().toISOString() }
            : item,
        ),
      )
    },
    [setItems],
  )

  const deleteItem = useCallback(
    async (id: string) => {
      const item = items.find((entry) => entry.id === id)
      if (item) {
        await Promise.all(item.attachmentIds.map((attachmentId) => deleteFile(attachmentId)))
      }
      setItems((prev) => prev.filter((entry) => entry.id !== id))
    },
    [items, setItems],
  )

  const addAttachment = useCallback(
    async (itemId: string, file: File) => {
      const meta = await saveFile(file)
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId
            ? {
                ...item,
                attachmentIds: [...item.attachmentIds, meta.id],
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      )
      return meta
    },
    [setItems],
  )

  const removeAttachment = useCallback(
    async (itemId: string, attachmentId: string) => {
      await deleteFile(attachmentId)
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId
            ? {
                ...item,
                attachmentIds: item.attachmentIds.filter((id) => id !== attachmentId),
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      )
    },
    [setItems],
  )

  return { items, createItem, updateItem, deleteItem, addAttachment, removeAttachment }
}
