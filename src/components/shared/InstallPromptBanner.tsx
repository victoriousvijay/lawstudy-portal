import { useEffect, useState } from 'react'
import { Download, Share, X } from 'lucide-react'
import { useInstallPrompt } from '../../hooks/useInstallPrompt'

const SHOW_DELAY_MS = 4000
const DISMISSED_KEY = 'lawstudy:v1:install-prompt-dismissed-session'

export function InstallPromptBanner() {
  const { installed, canPromptNatively, isIos, promptInstall } = useInstallPrompt()
  const [visible, setVisible] = useState(false)
  const [dismissedThisSession, setDismissedThisSession] = useState(
    () => sessionStorage.getItem(DISMISSED_KEY) === 'true',
  )

  useEffect(() => {
    if (installed || dismissedThisSession) return
    const timer = setTimeout(() => setVisible(true), SHOW_DELAY_MS)
    return () => clearTimeout(timer)
  }, [installed, dismissedThisSession])

  const dismiss = () => {
    setVisible(false)
    setDismissedThisSession(true)
    sessionStorage.setItem(DISMISSED_KEY, 'true')
  }

  const handleInstall = async () => {
    const outcome = await promptInstall()
    if (outcome === 'accepted') setVisible(false)
  }

  if (installed || !visible) return null
  // Nothing we can do on browsers that neither fired beforeinstallprompt nor are iOS.
  if (!canPromptNatively && !isIos) return null

  return (
    <div
      role="dialog"
      aria-label="Install app"
      className="fixed inset-x-3 bottom-20 z-40 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-lg md:inset-x-auto md:bottom-6 md:right-6 md:w-80"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss install prompt"
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-blush)]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-maroon)] text-white">
          <Download className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--color-ink)]">
            Install Vrinda LLB Study Portal
          </p>
          {isIos && !canPromptNatively ? (
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Tap <Share className="inline h-3 w-3 -translate-y-0.5" aria-hidden="true" /> Share,
              then "Add to Home Screen" — use it even without internet.
            </p>
          ) : (
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Add it to your home screen for one-tap access, even without internet.
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="min-h-9 rounded-lg border border-[var(--color-border)] px-3 text-xs font-medium text-[var(--color-ink)]"
        >
          Maybe later
        </button>
        {canPromptNatively && (
          <button
            type="button"
            onClick={handleInstall}
            className="min-h-9 rounded-lg bg-[var(--color-maroon)] px-3 text-xs font-medium text-white"
          >
            Install
          </button>
        )}
      </div>
    </div>
  )
}
