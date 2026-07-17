import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { EmptyState } from './EmptyState'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
        action={
          <Link
            to="/"
            className="mt-1 inline-flex min-h-11 items-center rounded-lg bg-[var(--color-maroon)] px-4 text-sm font-medium text-white"
          >
            Back to Dashboard
          </Link>
        }
      />
    </div>
  )
}
