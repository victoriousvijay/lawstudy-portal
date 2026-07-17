interface ProgressBarProps {
  value: number
  max: number
  label?: string
}

export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const percent = max > 0 ? Math.round((value / max) * 100) : 0

  return (
    <div>
      {label && (
        <div className="mb-1 flex items-center justify-between text-xs text-[var(--color-muted)]">
          <span>{label}</span>
          <span>{percent}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
        className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-blush)]"
      >
        <div
          className="h-full rounded-full bg-[var(--color-available)] transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
