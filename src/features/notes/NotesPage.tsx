import { useMemo, useState } from 'react'
import { Plus, StickyNote, Trash2 } from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { FilterChips } from '../../components/shared/FilterChips'
import { SearchBar } from '../../components/shared/SearchBar'
import { FileAttachments } from '../../components/shared/FileAttachments'
import { useNotes } from '../../hooks/useNotes'
import { formatRelativeTime } from '../../utils/format'

export function NotesPage() {
  const {
    notes,
    categories,
    createNote,
    updateNote,
    deleteNote,
    addAttachment,
    removeAttachment,
    addCategory,
  } = useNotes()

  const [categoryFilter, setCategoryFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftCategory, setDraftCategory] = useState(categories[0]?.id ?? 'other')
  const [draftContent, setDraftContent] = useState('')
  const [creatingCategory, setCreatingCategory] = useState(false)
  const [newCategoryLabel, setNewCategoryLabel] = useState('')

  const categoryOptions = useMemo(
    () => [{ value: 'all', label: 'All notes' }, ...categories.map((c) => ({ value: c.id, label: c.label }))],
    [categories],
  )

  const visibleNotes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return notes.filter((note) => {
      if (categoryFilter !== 'all' && note.categoryId !== categoryFilter) return false
      if (!normalizedQuery) return true
      return (
        note.title.toLowerCase().includes(normalizedQuery) ||
        note.content.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [notes, categoryFilter, query])

  const startNewNote = () => {
    setEditingId('new')
    setDraftTitle('')
    setDraftCategory(categories[0]?.id ?? 'other')
    setDraftContent('')
  }

  const startEditNote = (id: string) => {
    const note = notes.find((n) => n.id === id)
    if (!note) return
    setEditingId(id)
    setDraftTitle(note.title)
    setDraftCategory(note.categoryId)
    setDraftContent(note.content)
  }

  const cancelEdit = () => setEditingId(null)

  const saveDraft = () => {
    if (!draftTitle.trim()) return
    if (editingId === 'new') {
      const note = createNote({ title: draftTitle, categoryId: draftCategory, content: draftContent })
      setEditingId(note.id)
      return
    }
    if (editingId) {
      updateNote(editingId, { title: draftTitle, categoryId: draftCategory, content: draftContent })
      setEditingId(null)
    }
  }

  const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? 'Other'

  return (
    <div className="space-y-5">
      <PageHeader
        title="My Notes"
        description="Personal notes, categorized, with PDF and image attachments — saved on this device."
        actions={
          <button
            type="button"
            onClick={startNewNote}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New note
          </button>
        }
      />

      {editingId && (
        <div className="space-y-3 rounded-xl border border-[var(--color-maroon)] bg-[var(--color-blush)] p-4">
          <input
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Note title"
            className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-semibold text-[var(--color-ink)] focus:border-[var(--color-maroon)]"
          />

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={draftCategory}
              onChange={(e) => setDraftCategory(e.target.value)}
              className="min-h-9 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2 text-sm text-[var(--color-ink)]"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>

            {creatingCategory ? (
              <div className="flex items-center gap-1">
                <input
                  value={newCategoryLabel}
                  onChange={(e) => setNewCategoryLabel(e.target.value)}
                  placeholder="New category name"
                  className="min-h-9 rounded-lg border border-[var(--color-border)] px-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCategoryLabel.trim()) return
                    const category = addCategory(newCategoryLabel.trim())
                    setDraftCategory(category.id)
                    setNewCategoryLabel('')
                    setCreatingCategory(false)
                  }}
                  className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-3 text-xs font-medium text-white"
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCreatingCategory(true)}
                className="text-xs font-medium text-[var(--color-maroon)]"
              >
                + New category
              </button>
            )}
          </div>

          <textarea
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
            rows={5}
            placeholder="Write your note…"
            className="w-full rounded-lg border border-[var(--color-border)] p-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-maroon)]"
          />

          {editingId !== 'new' && (
            <FileAttachments
              attachmentIds={notes.find((n) => n.id === editingId)?.attachmentIds ?? []}
              onAdd={(file) => addAttachment(editingId, file)}
              onRemove={(attachmentId) => removeAttachment(editingId, attachmentId)}
            />
          )}
          {editingId === 'new' && (
            <p className="text-xs text-[var(--color-muted)]">
              Save the note first, then attach PDFs or images to it.
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={cancelEdit}
              className="min-h-9 rounded-lg border border-[var(--color-border)] px-4 text-sm font-medium text-[var(--color-ink)]"
            >
              {editingId === 'new' ? 'Cancel' : 'Done'}
            </button>
            {editingId === 'new' && (
              <button
                type="button"
                onClick={saveDraft}
                disabled={!draftTitle.trim()}
                className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white disabled:opacity-50"
              >
                Save note
              </button>
            )}
            {editingId !== 'new' && (
              <button
                type="button"
                onClick={saveDraft}
                className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
              >
                Save changes
              </button>
            )}
          </div>
        </div>
      )}

      <SearchBar value={query} onChange={setQuery} placeholder="Search your notes…" />
      <FilterChips
        label="Filter by category"
        options={categoryOptions}
        value={categoryFilter}
        onChange={setCategoryFilter}
      />

      {visibleNotes.length === 0 ? (
        <EmptyState
          icon={StickyNote}
          title="No notes yet"
          description="Create your first note — lecture notes, case notes, assignments, whatever you need."
        />
      ) : (
        <ul className="space-y-3">
          {visibleNotes.map((note) => (
            <li key={note.id} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => startEditNote(note.id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
                    {note.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--color-muted)]">
                    {note.content || 'No content yet'}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => deleteNote(note.id)}
                  aria-label={`Delete note ${note.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--color-muted)]">
                <span className="rounded-full bg-[var(--color-blush)] px-2 py-0.5 font-medium text-[var(--color-maroon-dark)]">
                  {categoryLabel(note.categoryId)}
                </span>
                <span>{formatRelativeTime(note.updatedAt)}</span>
                {note.attachmentIds.length > 0 && (
                  <span>
                    {note.attachmentIds.length} attachment{note.attachmentIds.length > 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
