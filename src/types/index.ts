export interface LawCourse {
  id: string
  name: string
  subtitle: string
  durationYears: number
  totalSemesters: number
  years: AcademicYear[]
}

export interface AcademicYear {
  year: number
  label: string
  semesters: Semester[]
}

export interface Semester {
  id: string
  number: number
  year: number
  courseCode?: string
  title: string
  subjects: LawSubject[]
}

export interface LawSubject {
  id: string
  slug: string
  name: string
  shortName?: string
  paperCode?: string
  semester: number
  year: number
  credits?: number
  maxMarks?: number
  minPassMarks?: number
  examDurationHours?: number
  objective?: string
  units: LawUnit[]
  readings?: Reading[]
  leadingCases?: LeadingCase[]
  practicalOrClinical?: boolean
  materialStatus: MaterialAvailability
}

export interface LawUnit {
  id: string
  subjectId: string
  number: number
  title: string
  topics: string[]
  materialStatus: MaterialAvailability
  materialIds?: string[]
}

export interface Reading {
  id: string
  citation: string
}

export interface LeadingCase {
  id: string
  title: string
  citation?: string
}

export type MaterialAvailability = 'available' | 'coming-soon'

export type StudyMaterialType =
  | 'notes'
  | 'pdf'
  | 'case-law'
  | 'bare-act'
  | 'assignment'
  | 'question-paper'
  | 'presentation'
  | 'image'
  | 'other'

export interface StudyMaterial {
  id: string
  slug: string
  title: string
  originalFilename: string
  subjectId: string
  semester: number
  year: number
  unitId?: string
  type: StudyMaterialType
  fileFormat: string
  filePath: string
  fileSizeBytes?: number
  pageCount?: number
  description?: string
  keywords: string[]
  isAvailable: boolean
  previewSupported: boolean
  createdAt?: string
  updatedAt?: string
}

export interface ProgressState {
  completedTopicIds: string[]
  completedUnitIds: string[]
  studiedMaterialIds: string[]
}

export interface BookmarkState {
  subjectIds: string[]
  unitIds: string[]
  materialIds: string[]
}

export type NotableEntityType = 'subject' | 'unit' | 'material'

export interface PersonalNote {
  id: string
  entityType: NotableEntityType
  entityId: string
  content: string
  updatedAt: string
}

export interface RecentItem {
  id: string
  entityType: NotableEntityType
  entityId: string
  title: string
  route: string
  viewedAt: string
}

export type ThemeMode = 'light' | 'dark' | 'system'

export interface SyllabusFilters {
  year: number | 'all'
  semester: number | 'all'
  subjectId: string | 'all'
  completion: 'all' | 'completed' | 'incomplete'
  sort: 'semester' | 'unit-order' | 'alphabetical' | 'recent'
}

export interface MaterialFilters {
  semester: number | 'all'
  subjectId: string | 'all'
  type: StudyMaterialType | 'all'
  availability: MaterialAvailability | 'all'
}

export type SearchResultType =
  | 'subject'
  | 'unit'
  | 'topic'
  | 'material'
  | 'case'
  | 'reading'

export interface SearchRecord {
  id: string
  title: string
  subtitle?: string
  body: string
  type: SearchResultType
  year: number
  semester: number
  subjectId: string
  unitId?: string
  route: string
  availability: MaterialAvailability
}

// --- File storage (IndexedDB-backed blobs for note/vault attachments) ---

export interface StoredFileMeta {
  id: string
  name: string
  mimeType: string
  sizeBytes: number
  kind: 'pdf' | 'image' | 'other'
  createdAt: string
}

// --- My Notes ---

export interface NoteCategory {
  id: string
  label: string
}

export interface Note {
  id: string
  title: string
  categoryId: string
  content: string
  attachmentIds: string[]
  createdAt: string
  updatedAt: string
}

// --- Vault ---

export type VaultItemType = 'credential' | 'document'

export interface VaultItem {
  id: string
  type: VaultItemType
  title: string
  username?: string
  password?: string
  url?: string
  notes?: string
  attachmentIds: string[]
  createdAt: string
  updatedAt: string
}

// --- Tasks ---

export type TaskType = 'exam' | 'assignment' | 'submission' | 'other'

export interface CollegeTask {
  id: string
  title: string
  type: TaskType
  dueDate: string
  subjectId?: string
  notes?: string
  completed: boolean
  createdAt: string
}

// --- Case briefs (personal, per leading case) ---

export interface CaseBrief {
  caseId: string
  content: string
  updatedAt: string
}
