import { cn } from '../../utils/cn'

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn('animate-pulse rounded-lg bg-[var(--color-blush)]', className)}
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="space-y-3 rounded-xl border border-[var(--color-border)] p-4">
      <LoadingSkeleton className="h-4 w-2/3" />
      <LoadingSkeleton className="h-3 w-1/3" />
      <LoadingSkeleton className="h-3 w-full" />
    </div>
  )
}
