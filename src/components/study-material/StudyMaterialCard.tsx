import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { MaterialAvailabilityBadge } from './MaterialAvailabilityBadge'
import { DownloadButton } from './DownloadButton'
import { formatFileSize } from '../../utils/format'
import type { StudyMaterial } from '../../types'

interface StudyMaterialCardProps {
  material: StudyMaterial
  to: string
}

export function StudyMaterialCard({ material, to }: StudyMaterialCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-maroon)]">
        <FileText className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <Link
          to={to}
          className="block truncate text-sm font-semibold text-[var(--color-ink)] hover:text-[var(--color-maroon)]"
        >
          {material.title}
        </Link>
        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
          {material.fileFormat.toUpperCase()}
          {material.fileSizeBytes ? ` · ${formatFileSize(material.fileSizeBytes)}` : ''}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <MaterialAvailabilityBadge status={material.isAvailable ? 'available' : 'coming-soon'} />
          {material.isAvailable && (
            <DownloadButton filePath={material.filePath} fileName={material.originalFilename} />
          )}
        </div>
      </div>
    </div>
  )
}
