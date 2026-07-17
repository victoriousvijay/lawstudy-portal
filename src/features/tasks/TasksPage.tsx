import { useMemo, useState } from 'react'
import { CalendarClock, FileEdit, FileUp, GraduationCap, Plus, Trash2 } from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'
import { useTasks } from '../../hooks/useTasks'
import { getAllSubjects } from '../../data/course'
import { cn } from '../../utils/cn'
import type { TaskType } from '../../types'

const TYPE_META: Record<TaskType, { label: string; icon: typeof GraduationCap }> = {
  exam: { label: 'Exam', icon: GraduationCap },
  assignment: { label: 'Assignment', icon: FileEdit },
  submission: { label: 'File Submission', icon: FileUp },
  other: { label: 'Other', icon: CalendarClock },
}

function startOfDay(date: Date) {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function dueBucket(dueDate: string, completed: boolean): 'overdue' | 'today' | 'upcoming' | 'done' {
  if (completed) return 'done'
  const today = startOfDay(new Date())
  const due = startOfDay(new Date(dueDate))
  if (due.getTime() < today.getTime()) return 'overdue'
  if (due.getTime() === today.getTime()) return 'today'
  return 'upcoming'
}

const BUCKET_LABELS: Record<string, string> = {
  overdue: 'Overdue',
  today: 'Due today',
  upcoming: 'Upcoming',
  done: 'Completed',
}

export function TasksPage() {
  const { tasks, createTask, toggleComplete, deleteTask } = useTasks()
  const subjects = useMemo(() => getAllSubjects(), [])

  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [type, setType] = useState<TaskType>('exam')
  const [dueDate, setDueDate] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [notes, setNotes] = useState('')

  const grouped = useMemo(() => {
    const groups: Record<string, typeof tasks> = { overdue: [], today: [], upcoming: [], done: [] }
    for (const task of tasks) {
      groups[dueBucket(task.dueDate, task.completed)]?.push(task)
    }
    for (const key of ['overdue', 'today', 'upcoming', 'done']) {
      groups[key]?.sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    }
    return groups
  }, [tasks])

  const resetForm = () => {
    setTitle('')
    setType('exam')
    setDueDate('')
    setSubjectId('')
    setNotes('')
    setShowForm(false)
  }

  const handleCreate = () => {
    if (!title.trim() || !dueDate) return
    createTask({ title, type, dueDate, subjectId: subjectId || undefined, notes: notes || undefined })
    resetForm()
  }

  const subjectName = (id?: string) => subjects.find((s) => s.id === id)?.name

  return (
    <div className="space-y-5">
      <PageHeader
        title="Tasks"
        description="Exams, assignments, and submissions — never miss a college deadline."
        actions={
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add task
          </button>
        }
      />

      {showForm && (
        <div className="space-y-3 rounded-xl border border-[var(--color-maroon)] bg-[var(--color-blush)] p-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Jurisprudence End-Semester Exam"
            className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-maroon)]"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as TaskType)}
              className="min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm"
            >
              {(Object.keys(TYPE_META) as TaskType[]).map((key) => (
                <option key={key} value={key}>
                  {TYPE_META[key].label}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm"
            />
          </div>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full min-h-11 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm"
          >
            <option value="">No subject linked</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name} (Semester {subject.semester})
              </option>
            ))}
          </select>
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
              disabled={!title.trim() || !dueDate}
              className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white disabled:opacity-50"
            >
              Save task
            </button>
          </div>
        </div>
      )}

      {tasks.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title="No tasks yet"
          description="Add exams, assignments, and file submissions to keep track of college deadlines."
        />
      ) : (
        (['overdue', 'today', 'upcoming', 'done'] as const).map((bucket) =>
          grouped[bucket] && grouped[bucket].length > 0 ? (
            <section key={bucket}>
              <h2
                className={cn(
                  'mb-2 text-xs font-semibold uppercase tracking-wide',
                  bucket === 'overdue'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-[var(--color-muted)]',
                )}
              >
                {BUCKET_LABELS[bucket]} ({grouped[bucket].length})
              </h2>
              <ul className="space-y-2">
                {grouped[bucket].map((task) => {
                  const Icon = TYPE_META[task.type].icon
                  return (
                    <li
                      key={task.id}
                      className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
                    >
                      <button
                        type="button"
                        onClick={() => toggleComplete(task.id)}
                        aria-pressed={task.completed}
                        aria-label={
                          task.completed ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`
                        }
                        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)]"
                      >
                        {task.completed && <span className="h-3 w-3 rounded-full bg-[var(--color-maroon)]" />}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            'text-sm font-medium text-[var(--color-ink)]',
                            task.completed && 'text-[var(--color-muted)] line-through',
                          )}
                        >
                          {task.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--color-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <Icon className="h-3 w-3" aria-hidden="true" />
                            {TYPE_META[task.type].label}
                          </span>
                          <span>
                            {new Date(task.dueDate).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                          {subjectName(task.subjectId) && <span>{subjectName(task.subjectId)}</span>}
                        </div>
                        {task.notes && <p className="mt-1 text-sm text-[var(--color-muted)]">{task.notes}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete task ${task.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] hover:text-[var(--color-maroon)]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : null,
        )
      )}
    </div>
  )
}
