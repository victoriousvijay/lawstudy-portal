import { useMemo, useState } from 'react'
import { AlertTriangle, Copy, Eye, EyeOff, KeyRound, Plus, Trash2 } from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { FileAttachments } from '../../components/shared/FileAttachments'
import { useVault } from '../../hooks/useVault'
import type { VaultItemType } from '../../types'
import { cn } from '../../utils/cn'

function CredentialPassword({ value }: { value?: string }) {
  const [visible, setVisible] = useState(false)

  if (!value) return <span className="text-[var(--color-muted)]">—</span>

  return (
    <span className="flex items-center gap-2">
      <span className="font-mono text-sm text-[var(--color-ink)]">
        {visible ? value : '•'.repeat(Math.min(value.length, 12))}
      </span>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
      >
        {visible ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(value)}
        aria-label="Copy password"
        className="text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
      >
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </span>
  )
}

export function VaultPage() {
  const { items, createItem, deleteItem, addAttachment, removeAttachment } = useVault()
  const [tab, setTab] = useState<VaultItemType>('credential')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [url, setUrl] = useState('')
  const [notes, setNotes] = useState('')

  const visibleItems = useMemo(() => items.filter((item) => item.type === tab), [items, tab])

  const resetForm = () => {
    setTitle('')
    setUsername('')
    setPassword('')
    setUrl('')
    setNotes('')
    setShowForm(false)
  }

  const handleCreate = () => {
    if (!title.trim()) return
    createItem({
      type: tab,
      title,
      username: tab === 'credential' ? username : undefined,
      password: tab === 'credential' ? password : undefined,
      url: tab === 'credential' ? url : undefined,
      notes,
    })
    resetForm()
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Vault"
        description="Passwords, credentials, and important documents — kept only on this device."
        actions={
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </button>
        }
      />

      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <p>
          This vault is not locked or encrypted — anyone with access to this browser/device can
          read what you save here. It stores data locally on this device only (never sent
          anywhere). Use it for convenience, not for your most sensitive accounts.
        </p>
      </div>

      <div role="tablist" aria-label="Vault sections" className="flex gap-2 border-b border-[var(--color-border)]">
        {(['credential', 'document'] as VaultItemType[]).map((type) => (
          <button
            key={type}
            role="tab"
            type="button"
            aria-selected={tab === type}
            onClick={() => {
              setTab(type)
              setShowForm(false)
            }}
            className={cn(
              'min-h-11 border-b-2 px-3 text-sm font-medium',
              tab === type
                ? 'border-[var(--color-maroon)] text-[var(--color-maroon)]'
                : 'border-transparent text-[var(--color-muted)]',
            )}
          >
            {type === 'credential' ? 'Credentials' : 'Documents'}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="space-y-3 rounded-xl border border-[var(--color-maroon)] bg-[var(--color-blush)] p-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={tab === 'credential' ? 'e.g. College Portal Login' : 'e.g. Aadhaar Card'}
            className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-maroon)]"
          />
          {tab === 'credential' && (
            <>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username / email"
                className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-maroon)]"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 font-mono text-sm focus:border-[var(--color-maroon)]"
              />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Website / link (optional)"
                className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-maroon)]"
              />
            </>
          )}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Notes (optional)"
            className="w-full rounded-lg border border-[var(--color-border)] p-3 text-sm focus:border-[var(--color-maroon)]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="min-h-9 rounded-lg border border-[var(--color-border)] px-4 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreate}
              disabled={!title.trim()}
              className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white disabled:opacity-50"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <EmptyState
          icon={KeyRound}
          title={tab === 'credential' ? 'No credentials saved yet' : 'No documents saved yet'}
        />
      ) : (
        <ul className="space-y-3">
          {visibleItems.map((item) => (
            <li key={item.id} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--color-ink)]">{item.title}</p>
                  {item.type === 'credential' && (
                    <div className="mt-1 space-y-1 text-sm">
                      {item.username && (
                        <p className="text-[var(--color-muted)]">
                          User: <span className="text-[var(--color-ink)]">{item.username}</span>
                        </p>
                      )}
                      <div className="flex items-center gap-1 text-[var(--color-muted)]">
                        Password: <CredentialPassword value={item.password} />
                      </div>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block truncate text-[var(--color-maroon)] underline"
                        >
                          {item.url}
                        </a>
                      )}
                    </div>
                  )}
                  {item.notes && (
                    <p className="mt-1 text-sm text-[var(--color-muted)]">{item.notes}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  aria-label={`Delete ${item.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {item.type === 'document' && (
                <div className="mt-3">
                  <FileAttachments
                    attachmentIds={item.attachmentIds}
                    onAdd={(file) => addAttachment(item.id, file)}
                    onRemove={(attachmentId) => removeAttachment(item.id, attachmentId)}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
