import {
  Banknote,
  BookOpen,
  Briefcase,
  Building2,
  Cpu,
  Fingerprint,
  Gavel,
  Globe2,
  Heart,
  Landmark,
  Leaf,
  Scale,
  ScrollText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const KEYWORD_ICON_MAP: Array<[RegExp, LucideIcon]> = [
  [/tort/i, ShieldCheck],
  [/contract/i, ScrollText],
  [/constitution/i, Landmark],
  [/jurisprudence/i, Scale],
  [/labour|industrial/i, Briefcase],
  [/family|hindu|mohammedan|marriage/i, Heart],
  [/international|human rights/i, Globe2],
  [/crime|penal|criminal/i, Gavel],
  [/company|banking|taxation|property|land/i, Building2],
  [/evidence|procedure|civil procedure/i, BookOpen],
  [/environment/i, Leaf],
  [/technology|computer/i, Cpu],
  [/ethic|advocate|profession/i, UsersRound],
  [/intellectual property/i, Fingerprint],
  [/economics/i, Banknote],
]

export function LawSubjectIcon({
  subjectName,
  className = 'h-5 w-5',
}: {
  subjectName: string
  className?: string
}) {
  const match = KEYWORD_ICON_MAP.find(([pattern]) => pattern.test(subjectName))
  const Icon = match?.[1] ?? Scale
  return <Icon className={className} aria-hidden="true" />
}
