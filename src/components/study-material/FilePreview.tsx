import { FileText, ImageIcon, Presentation } from 'lucide-react'
import { DownloadButton } from './DownloadButton'
import type { StudyMaterial } from '../../types'

function isPreviewableInBrowser(fileFormat: string) {
  return ['pdf', 'png', 'jpg', 'jpeg', 'webp'].includes(fileFormat.toLowerCase())
}

function FormatIcon({ fileFormat }: { fileFormat: string }) {
  const format = fileFormat.toLowerCase()
  if (['png', 'jpg', 'jpeg', 'webp'].includes(format)) {
    return <ImageIcon className="h-10 w-10" aria-hidden="true" />
  }
  if (['ppt', 'pptx'].includes(format)) {
    return <Presentation className="h-10 w-10" aria-hidden="true" />
  }
  return <FileText className="h-10 w-10" aria-hidden="true" />
}

export function FilePreview({ material }: { material: StudyMaterial }) {
  if (!material.isAvailable) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] py-10 text-center text-[var(--color-muted)]">
        <FormatIcon fileFormat={material.fileFormat} />
        <p className="text-sm font-medium">File not found</p>
        <p className="max-w-xs text-xs">
          This material is registered but the file is missing from the server.
        </p>
      </div>
    )
  }

  if (material.fileFormat.toLowerCase() === 'pdf' && material.previewSupported) {
    return (
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)]">
        <iframe
          src={material.filePath}
          title={material.title}
          className="h-[70vh] w-full"
        />
      </div>
    )
  }

  if (['png', 'jpg', 'jpeg', 'webp'].includes(material.fileFormat.toLowerCase())) {
    return (
      <img
        src={material.filePath}
        alt={material.title}
        className="w-full rounded-xl border border-[var(--color-border)] object-contain"
      />
    )
  }

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-blush)]/40 py-10 text-center text-[var(--color-navy)]">
      <FormatIcon fileFormat={material.fileFormat} />
      <div>
        <p className="text-sm font-medium">Preview not supported for this file type</p>
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          {isPreviewableInBrowser(material.fileFormat)
            ? 'Open the download to view this file.'
            : `Download the ${material.fileFormat.toUpperCase()} file to view it.`}
        </p>
      </div>
      <DownloadButton filePath={material.filePath} fileName={material.originalFilename} />
    </div>
  )
}
