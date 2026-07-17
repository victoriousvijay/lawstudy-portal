import { BookMarked } from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { EmptyState } from '../../components/shared/EmptyState'

export function HandbookPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Handbook" description="Official college/course handbook." />
      <EmptyState
        icon={BookMarked}
        title="Handbook coming soon"
        description="The handbook document hasn't been added yet. Once it's uploaded, it will open here for offline reading."
      />
    </div>
  )
}
