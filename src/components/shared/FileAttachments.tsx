import { useEffect, useState } from 'react'
import { FileText, ImageIcon, Paperclip, Trash2, X } from 'lucide-react'
import { getFile } from '../../services/fileStorage'
import { formatFileSize } from '../../utils/format'
import type { StoredFileMeta } from '../../types'

interface AttachmentEntry {
  id: string
  meta?: StoredFileMeta
  url?: string
}

interface FileAttachmentsProps {
  attachmentIds: string[]
  onAdd: (file: File) => unknown
  onRemove: (id: string) => unknown
  accept?: string
}

export function FileAttachments({
  attachmentIds,
  onAdd,
  onRemove,
  accept = 'application/pdf,image/*',
}: FileAttachmentsProps) {
  const [entries, setEntries] = useState<Record<string, AttachmentEntry>>({})
  const [preview, setPreview] = useState<AttachmentEntry | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadMissing() {
      const missingIds = attachmentIds.filter((id) => !entries[id])
      if (missingIds.length === 0) return

      const loaded = await Promise.all(
        missingIds.map(async (id) => {
          const record = await getFile(id)
          const url = record ? URL.createObjectURL(record.blob) : undefined
          return [id, { id, meta: record?.meta, url }] as const
        }),
      )
      if (!cancelled) {
        setEntries((prev) => {
          const next = { ...prev }
          for (const [id, entry] of loaded) next[id] = entry
          return next
        })
      }
    }

    void loadMissing()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attachmentIds.join(',')])

  const handleFileInput = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) await onAdd(file)
    event.target.value = ''
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {attachmentIds.map((id) => {
          const entry = entries[id]
          const isImage = entry?.meta?.kind === 'image'
          return (
            <div
              key={id}
              className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs"
            >
              <button
                type="button"
                onClick={() => entry && setPreview(entry)}
                className="flex items-center gap-1.5 text-[var(--color-ink)]"
              >
                {isImage ? (
                  <ImageIcon className="h-3.5 w-3.5 text-[var(--color-maroon)]" aria-hidden="true" />
                ) : (
                  <FileText className="h-3.5 w-3.5 text-[var(--color-maroon)]" aria-hidden="true" />
                )}
                <span className="max-w-[140px] truncate">{entry?.meta?.name ?? 'Loading…'}</span>
                {entry?.meta?.sizeBytes && (
                  <span className="text-[var(--color-muted)]">
                    {formatFileSize(entry.meta.sizeBytes)}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onRemove(id)}
                aria-label={`Remove attachment ${entry?.meta?.name ?? ''}`}
                className="text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>

      <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-border)] px-3 text-xs font-medium text-[var(--color-muted)] hover:border-[var(--color-maroon)] hover:text-[var(--color-maroon)]">
        <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
        Attach PDF or image
        <input type="file" accept={accept} className="hidden" onChange={handleFileInput} />
      </label>

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-xl bg-[var(--color-surface)] p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="truncate text-sm font-medium text-[var(--color-ink)]">
                {preview.meta?.name}
              </p>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--color-blush)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {preview.meta?.kind === 'image' ? (
              <img src={preview.url} alt={preview.meta.name} className="w-full rounded-lg" />
            ) : preview.meta?.kind === 'pdf' ? (
              <iframe src={preview.url} title={preview.meta.name} className="h-[70vh] w-full rounded-lg" />
            ) : (
              <a
                href={preview.url}
                download={preview.meta?.name}
                className="text-sm text-[var(--color-maroon)] underline"
              >
                Download {preview.meta?.name}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
