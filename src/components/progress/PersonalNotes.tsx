import { useState } from 'react'
import { usePersonalNotes } from '../../hooks/usePersonalNotes'
import type { NotableEntityType } from '../../types'

interface PersonalNotesProps {
  entityType: NotableEntityType
  entityId: string
}

// Keyed by `${entityType}-${entityId}` from the parent so this component
// remounts (resetting local state) instead of syncing via an effect.
export function PersonalNotes({ entityType, entityId }: PersonalNotesProps) {
  const { getNote, saveNote } = usePersonalNotes()
  const existing = getNote(entityType, entityId)
  const [draft, setDraft] = useState(existing?.content ?? '')
  const [savedAt, setSavedAt] = useState<string | null>(existing?.updatedAt ?? null)

  const handleBlur = () => {
    if (draft === (existing?.content ?? '')) return
    saveNote(entityType, entityId, draft)
    setSavedAt(new Date().toISOString())
  }

  return (
    <div>
      <label
        htmlFor={`notes-${entityType}-${entityId}`}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
      >
        Personal notes
      </label>
      <textarea
        id={`notes-${entityType}-${entityId}`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={handleBlur}
        rows={4}
        placeholder="Add your own notes here — saved on this device only."
        className="w-full rounded-lg border border-[var(--color-border)] p-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-maroon)]"
      />
      {savedAt && (
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          Saved {new Date(savedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      )}
    </div>
  )
}
