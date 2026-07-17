interface ProgressRingProps {
  value: number
  max: number
  size?: number
  strokeWidth?: number
}

export function ProgressRing({ value, max, size = 64, strokeWidth = 6 }: ProgressRingProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percent / 100) * circumference

  return (
    <div
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Overall progress"
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-blush)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-available)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset]"
        />
      </svg>
      <span className="absolute text-sm font-semibold text-[var(--color-ink)]">
        {percent}%
      </span>
    </div>
  )
}
