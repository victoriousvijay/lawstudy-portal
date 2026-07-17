import type { StudyMaterial } from '../../types'

// Source folder (not referenced at runtime):
// C:\Users\KABLEWALA IT\Downloads\LLB Study Material\6th sem notes
// Files were copied into public/study-material/semester-6/<subject-slug>/ and
// normalized to safe kebab-case filenames. unitId is left undefined for all
// entries below because the source PDFs are single consolidated subject notes
// that were not pre-split by unit — do not fabricate a unit mapping.

export const semester6Materials: StudyMaterial[] = [
  {
    id: 'semester-6-jurisprudence-notes',
    slug: 'jurisprudence-notes',
    title: 'Jurisprudence — Consolidated Notes',
    originalFilename:
      'Jurisprudence-Osmania-University-llb-Notes-OU-llb-semester-notes-PDF-Download.pdf',
    subjectId: 'semester-6-jurisprudence',
    semester: 6,
    year: 3,
    type: 'notes',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/jurisprudence/jurisprudence-notes.pdf',
    fileSizeBytes: 47579608,
    keywords: ['jurisprudence', 'legal theory', 'schools of jurisprudence', 'austin', 'kelsen'],
    isAvailable: true,
    previewSupported: true,
  },
  {
    id: 'semester-6-labour-industrial-laws-2-notes',
    slug: 'labour-industrial-laws-2-notes',
    title: 'Labour and Industrial Laws II — Consolidated Notes',
    originalFilename:
      'Labour-law-2-Osmania-University-llb-Notes-OU-llb-semester-notes-PDF-Download.pdf',
    subjectId: 'semester-6-labour-industrial-laws-2',
    semester: 6,
    year: 3,
    type: 'notes',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/labour-industrial-laws-2/labour-industrial-laws-2-notes.pdf',
    fileSizeBytes: 36758675,
    keywords: ['labour law', 'industrial law', 'factories act', 'trade union'],
    isAvailable: true,
    previewSupported: true,
  },
  {
    id: 'semester-6-family-law-2-notes',
    slug: 'family-law-2-notes',
    title: 'Family Law II (Mohammedan Law) — Consolidated Notes',
    originalFilename:
      'Family-law-Muslim-Law-Osmania-University-llb-Notes-OU-llb-semester-notes-PDF-Download.pdf',
    subjectId: 'semester-6-family-law-2',
    semester: 6,
    year: 3,
    type: 'notes',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/family-law-2/family-law-2-notes.pdf',
    fileSizeBytes: 40612836,
    keywords: ['muslim law', 'mohammedan law', 'marriage', 'divorce', 'wakf', 'inheritance'],
    isAvailable: true,
    previewSupported: true,
  },
  {
    id: 'semester-6-public-international-law-2-notes',
    slug: 'public-international-law-2-notes',
    title: 'Public International Law II — Consolidated Notes',
    originalFilename: '©Legal-Charcha-Public-International-Law.pdf',
    subjectId: 'semester-6-public-international-law-2',
    semester: 6,
    year: 3,
    type: 'notes',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/public-international-law-2/public-international-law-2-notes.pdf',
    fileSizeBytes: 471536,
    keywords: ['international law', 'united nations', 'human rights', 'treaty'],
    isAvailable: true,
    previewSupported: true,
  },
  {
    id: 'semester-6-law-of-crimes-ipc-1-notes',
    slug: 'law-of-crimes-ipc-1-notes',
    title: 'Law of Crimes I (Indian Penal Code I) — Consolidated Notes',
    originalFilename:
      'Law-of-Crimes-Osmania-University-llb-Notes-OU-llb-semester-notes-PDF-Download.pdf',
    subjectId: 'semester-6-law-of-crimes-ipc-1',
    semester: 6,
    year: 3,
    type: 'notes',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/law-of-crimes-ipc-1/law-of-crimes-ipc-1-notes.pdf',
    fileSizeBytes: 38737395,
    keywords: ['ipc', 'penal code', 'crime', 'general exceptions', 'abetment', 'conspiracy'],
    isAvailable: true,
    previewSupported: true,
  },
]
