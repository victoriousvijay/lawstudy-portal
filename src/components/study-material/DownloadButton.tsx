import { Download } from 'lucide-react'
import { cn } from '../../utils/cn'

interface DownloadButtonProps {
  filePath: string
  fileName: string
  disabled?: boolean
}

const baseClasses =
  'inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors'

export function DownloadButton({ filePath, fileName, disabled }: DownloadButtonProps) {
  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={cn(baseClasses, 'cursor-not-allowed bg-[var(--color-blush)] text-[var(--color-muted)]')}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download
      </button>
    )
  }

  return (
    <a
      href={filePath}
      download={fileName}
      className={cn(baseClasses, 'bg-[var(--color-maroon)] text-white hover:bg-[var(--color-maroon-dark)]')}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download
    </a>
  )
}
