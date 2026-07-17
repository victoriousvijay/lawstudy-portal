import type { StoredFileMeta } from '../types'

const DB_NAME = 'lawstudy-files-v1'
const STORE_NAME = 'files'
const DB_VERSION = 1

interface StoredFileRecord {
  meta: StoredFileMeta
  blob: Blob
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this environment'))
      return
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'meta.id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function classifyKind(mimeType: string): StoredFileMeta['kind'] {
  if (mimeType === 'application/pdf') return 'pdf'
  if (mimeType.startsWith('image/')) return 'image'
  return 'other'
}

export async function saveFile(file: File): Promise<StoredFileMeta> {
  const db = await openDatabase()
  const meta: StoredFileMeta = {
    id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    sizeBytes: file.size,
    kind: classifyKind(file.type),
    createdAt: new Date().toISOString(),
  }
  const record: StoredFileRecord = { meta, blob: file }

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(record)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  db.close()

  return meta
}

export async function getFile(id: string): Promise<StoredFileRecord | undefined> {
  const db = await openDatabase()
  const record = await new Promise<StoredFileRecord | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const request = tx.objectStore(STORE_NAME).get(id)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  db.close()
  return record
}

export async function deleteFile(id: string): Promise<void> {
  const db = await openDatabase()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  db.close()
}

export async function getFileObjectUrl(id: string): Promise<string | undefined> {
  const record = await getFile(id)
  if (!record) return undefined
  return URL.createObjectURL(record.blob)
}
