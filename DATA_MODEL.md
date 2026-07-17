# Data Model

## Core Types

```ts
export interface LawCourse {
  id: string;
  name: string;
  subtitle: string;
  durationYears: number;
  totalSemesters: number;
  years: AcademicYear[];
}

export interface AcademicYear {
  year: number;
  label: string;
  semesters: Semester[];
}

export interface Semester {
  id: string;
  number: number;
  year: number;
  courseCode?: string;
  title: string;
  subjects: LawSubject[];
}

export interface LawSubject {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  paperCode?: string;
  semester: number;
  year: number;
  credits?: number;
  maxMarks?: number;
  minPassMarks?: number;
  examDurationHours?: number;
  objective?: string;
  units: LawUnit[];
  readings?: Reading[];
  leadingCases?: LeadingCase[];
  practicalOrClinical?: boolean;
  materialStatus: MaterialAvailability;
}

export interface LawUnit {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  topics: string[];
  materialStatus: MaterialAvailability;
  materialIds?: string[];
}

export interface Reading {
  id: string;
  citation: string;
}

export interface LeadingCase {
  id: string;
  title: string;
  citation?: string;
}

export type MaterialAvailability = 'available' | 'coming-soon';

export type StudyMaterialType =
  | 'notes'
  | 'pdf'
  | 'case-law'
  | 'bare-act'
  | 'assignment'
  | 'question-paper'
  | 'presentation'
  | 'image'
  | 'other';

export interface StudyMaterial {
  id: string;
  slug: string;
  title: string;
  originalFilename: string;
  subjectId: string;
  semester: number;
  year: number;
  unitId?: string;
  type: StudyMaterialType;
  fileFormat: string;
  filePath: string;
  fileSizeBytes?: number;
  pageCount?: number;
  description?: string;
  keywords: string[];
  isAvailable: boolean;
  previewSupported: boolean;
  createdAt?: string;
  updatedAt?: string;
}
```

## Progress Types

```ts
export interface ProgressState {
  completedTopicIds: string[];
  completedUnitIds: string[];
  studiedMaterialIds: string[];
}

export interface BookmarkState {
  subjectIds: string[];
  unitIds: string[];
  materialIds: string[];
}

export interface PersonalNote {
  id: string;
  entityType: 'subject' | 'unit' | 'material';
  entityId: string;
  content: string;
  updatedAt: string;
}

export interface RecentItem {
  id: string;
  entityType: 'subject' | 'unit' | 'material';
  entityId: string;
  title: string;
  route: string;
  viewedAt: string;
}
```

## ID Conventions

- Semester: `semester-6`
- Subject: `semester-6-jurisprudence`
- Unit: `semester-6-jurisprudence-unit-1`
- Material: `semester-6-jurisprudence-unit-1-introduction-notes`

Never use array indexes as persistent IDs.
