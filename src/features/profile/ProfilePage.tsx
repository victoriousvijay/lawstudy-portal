import { Link } from 'react-router-dom'
import {
  Bookmark,
  CheckCircle2,
  Download,
  Monitor,
  Moon,
  Share,
  Sun,
  TrendingUp,
} from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { useTheme } from '../../hooks/useTheme'
import { useInstallPrompt } from '../../hooks/useInstallPrompt'
import { getAllSubjects } from '../../data/course'
import { useProgress } from '../../hooks/useProgress'
import { ProgressRing } from '../../components/progress/ProgressRing'
import { cn } from '../../utils/cn'

const THEME_OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const

function InstallAppSection() {
  const { installed, canPromptNatively, isIos, promptInstall } = useInstallPrompt()

  return (
    <section className="rounded-xl border border-[var(--color-border)] p-4">
      <h2 className="mb-2 text-sm font-semibold text-[var(--color-ink)]">Install app</h2>

      {installed ? (
        <p className="flex items-center gap-2 text-sm text-[var(--color-available)]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Already installed — you can use it offline from your home screen.
        </p>
      ) : (
        <>
          <p className="text-sm text-[var(--color-muted)]">
            Install Vrinda LLB Study Portal on this device for one-tap access and offline use.
          </p>
          {canPromptNatively ? (
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Install app
            </button>
          ) : isIos ? (
            <p className="mt-3 flex items-center gap-1.5 text-sm text-[var(--color-ink)]">
              Tap <Share className="h-4 w-4" aria-hidden="true" /> Share, then "Add to Home
              Screen".
            </p>
          ) : (
            <p className="mt-3 text-xs text-[var(--color-muted)]">
              Your browser hasn't offered an install prompt yet — try reloading, or look for
              "Install app" in the browser menu.
            </p>
          )}
        </>
      )}
    </section>
  )
}

export function ProfilePage() {
  const { theme, setTheme } = useTheme()
  const { progress } = useProgress()

  const allUnits = getAllSubjects().flatMap((subject) => subject.units)
  const completedUnits = allUnits.filter((unit) =>
    progress.completedUnitIds.includes(unit.id),
  ).length

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Preferences and study progress summary." />

      <section className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] p-4">
        <ProgressRing value={completedUnits} max={allUnits.length} size={64} />
        <div>
          <p className="text-sm font-semibold text-[var(--color-ink)]">Overall course progress</p>
          <p className="text-sm text-[var(--color-muted)]">
            {completedUnits} of {allUnits.length} units complete across all 10 semesters
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Link
          to="/bookmarks"
          className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-4 hover:border-[var(--color-maroon)]"
        >
          <Bookmark className="h-5 w-5 text-[var(--color-maroon)]" aria-hidden="true" />
          <span className="text-sm font-medium text-[var(--color-ink)]">Bookmarks</span>
        </Link>
        <Link
          to="/progress"
          className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-4 hover:border-[var(--color-maroon)]"
        >
          <TrendingUp className="h-5 w-5 text-[var(--color-maroon)]" aria-hidden="true" />
          <span className="text-sm font-medium text-[var(--color-ink)]">Study progress</span>
        </Link>
      </section>

      <InstallAppSection />

      <section>
        <h2 className="mb-2 text-sm font-semibold text-[var(--color-ink)]">Theme</h2>
        <div role="radiogroup" aria-label="Theme" className="flex gap-2">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={theme === option.value}
              onClick={() => setTheme(option.value)}
              className={cn(
                'flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border text-sm font-medium',
                theme === option.value
                  ? 'border-[var(--color-maroon)] bg-[var(--color-blush)] text-[var(--color-maroon-dark)]'
                  : 'border-[var(--color-border)] text-[var(--color-ink)]',
              )}
            >
              <option.icon className="h-4 w-4" aria-hidden="true" />
              {option.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
