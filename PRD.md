# LawStudy Portal — Product Requirements Document

## 1. Product Overview

LawStudy Portal is a professional, minimalist, mobile-first academic dashboard for students enrolled in the B.A. LL.B. Five-Year Integrated Course.

The portal organizes the complete course by academic year, semester, subject, unit, topic, syllabus, practical or clinical paper, and study material. The initial release includes the complete official syllabus structure for all ten semesters and real study material for Semester 6. Study material for all other semesters is represented with structured "Coming Soon" states while still showing official subject, unit, and topic information.

This is not a public university marketing website. It is a functional personal academic portal designed for daily student use.

## 2. Product Name

**LawStudy Portal**

Subtitle: **B.A. LL.B. Academic Companion**

## 3. Product Goals

1. Make the complete B.A. LL.B. syllabus easy to browse on mobile.
2. Let students navigate year-wise, semester-wise, subject-wise, and unit-wise.
3. Provide a dedicated Study Material section.
4. Import and organize actual Semester 6 notes.
5. Show official units and topics for all other semesters with "Study Material Coming Soon" states.
6. Provide full-text search across syllabus and study material.
7. Track progress, bookmarks, notes, recently viewed content, and study status.
8. Use structured reusable data so future semesters can be added without rewriting UI.
9. Be deployable on Vercel.

## 4. Non-Goals

- Public admissions website
- University ERP
- Faculty management
- Live classes
- Payment gateway
- Social networking
- AI-generated legal notes presented as official material
- Admin CMS in the first release

## 5. Target User

Primary user: A B.A. LL.B. student who primarily accesses the portal from a mobile phone.

User needs:
- Quickly find a subject or topic
- Open Semester 6 notes
- Track completed units
- Bookmark important legal topics
- Add personal notes
- See which material is available and what is coming soon

## 6. Course Structure

### Year 1
- Semester 1
- Semester 2

### Year 2
- Semester 3
- Semester 4

### Year 3
- Semester 5
- Semester 6

### Year 4
- Semester 7
- Semester 8

### Year 5
- Semester 9
- Semester 10

## 7. Semester-Wise Subjects

### Semester 1 — Course Code 103
- 1031 General English
- 1032 Political Science I
- 1033 General Principles of Sociology
- 1034 Law of Torts I
- 1035 Law of Contract

### Semester 2 — Course Code 104
- 1041 English for Law
- 1042 Political Science II
- 1043 Theoretical Perspectives of Sociology
- 1044 Law of Torts II
- 1045 Special Contracts

### Semester 3 — Course Code 105
- 1051 Economics I
- 1052 Political Science III
- 1053 Sociology III
- 1054 Computer Education
- 1055 Constitutional Law I

### Semester 4 — Course Code 106
- 1061 Economics II
- 1062 Political Science IV
- 1063 History I
- 1064 Hindi/French Elective
- 1065 Constitutional Law II

### Semester 5 — Course Code 107
- 1071 Economics III
- 1072 History II
- 1073 Labour and Industrial Laws I
- 1074 Family Law I — Hindu Law
- 1075 Public International Law I

### Semester 6 — Course Code 108
- 1081 Jurisprudence
- 1082 Labour and Industrial Laws II
- 1083 Family Law II — Mohammedan Law
- 1084 Public International Law II
- 1085 Law of Crimes I — Indian Penal Code I

### Semester 7 — Course Code 109
- 1091 Administrative Law
- 1092 Company Law
- 1093 Principles of Taxation Laws
- 1094 Property Laws
- 1095 Law of Crimes I — Indian Penal Code II

### Semester 8 — Course Code 110
- 1101 Intellectual Property Laws
- 1102 Environmental Laws
- 1103 Information Technology Law
- 1104 Law of Crimes II — Code of Criminal Procedure I
- 1105 Interpretation of Statutes and Principles of Legislation

### Semester 9 — Course Code 111
- 1111 Law of Evidence
- 1112 Land Laws
- 1113 Banking Laws
- 1114 Law of Crimes II — Code of Criminal Procedure II
- 1115 Code of Civil Procedure and Limitation Act I

### Semester 10 — Course Code 112
- 1121 Code of Civil Procedure and Limitation Act II
- 1122 Mediation, Conciliation and Arbitration
- 1123 Drafting, Pleading and Conveyance
- 1124 Professional Ethics and Professional Accounting
- 1125 Moot Court Exercise and Internship

## 8. Core User Flows

### Flow A — Browse Syllabus
1. Open app
2. Select academic year
3. Select semester
4. Select subject
5. Expand unit accordion
6. Read official topic list
7. Mark topic or unit complete

### Flow B — Open Semester 6 Notes
1. Open Study Material
2. Select Semester 6
3. Filter by subject or unit
4. Open material card
5. Preview or download file
6. Mark as studied or bookmark

### Flow C — Search
1. Open Search
2. Enter subject, paper code, unit, topic, case, act, or material title
3. View highlighted results
4. Open the exact subject, unit, or material

### Flow D — Coming Soon Material
1. Open a subject outside Semester 6
2. View official syllabus units
3. See "Study Material Coming Soon"
4. Bookmark subject or unit

## 9. Navigation

### Mobile Bottom Navigation
1. Home
2. Syllabus
3. Study Material
4. Search
5. Profile

### Desktop Sidebar
- Dashboard
- My Course
- Year 1
- Year 2
- Year 3
- Year 4
- Year 5
- All Semesters
- All Subjects
- Study Material
- Practical and Clinical Papers
- Bookmarks
- Study Progress
- Settings

## 10. Functional Requirements

### 10.1 Dashboard
Must show:
- Greeting
- Current course
- Current stage: Year 3 · Semester 6
- Semester 6 progress
- Five Semester 6 subjects
- Available material count
- Continue Studying
- Recently viewed
- Bookmarks
- Recently added materials
- Coming soon sections

### 10.2 Syllabus Browser
Must support:
- Academic year filter
- Semester filter
- Subject filter
- Content type filter
- Completion filter
- Sort by semester, unit order, alphabetical, recent
- Mobile filter chips
- Persistent filter state

### 10.3 Subject Pages
Each subject page must include:
- Subject name
- Paper code
- Semester
- Credits when available
- Maximum marks
- Exam duration
- Objective
- Syllabus tab
- Study Material tab
- Suggested Readings tab
- Important Cases tab when available
- Personal Notes tab
- Progress
- Bookmark
- Search within subject

### 10.4 Unit Accordions
Each unit must include:
- Unit number
- Unit title
- Topic list
- Completion checkbox
- Bookmark
- Personal notes
- Material status
- Open Material or Coming Soon label

### 10.5 Study Material
Semester 6 only in initial release.

Supported file types:
- PDF
- DOC
- DOCX
- PPT
- PPTX
- TXT
- PNG
- JPG
- JPEG
- WEBP

Material metadata:
- id
- title
- subject
- semester
- unit
- type
- format
- size
- description
- keywords
- path
- availability

### 10.6 File Import Rules
Source folder:
`C:\Users\KABLEWALA IT\Downloads\LLB Study Material\6th sem notes`

The app must not reference this path at runtime.

Files should be copied into:
`public/study-material/semester-6/`

Recommended subfolders:
- jurisprudence
- labour-industrial-laws-2
- family-law-2
- public-international-law-2
- law-of-crimes-ipc-1

If the environment cannot access the source folder, create the destination structure and a manifest template, then report missing files clearly.

### 10.7 Coming Soon State
For Semesters 1–5 and 7–10:
- Show official subjects
- Show official units
- Show official topic lists
- Do not invent files
- Display a clear Coming Soon badge
- Disable material open/download actions
- Allow bookmark and notify-later placeholders

### 10.8 Global Search
Search across:
- Years
- Semesters
- Subjects
- Paper codes
- Units
- Topics
- Material titles
- Material descriptions
- File text where available
- Case names
- Acts
- Readings

Result types:
- Syllabus
- Study Material
- Subject
- Unit
- Case
- Reading

### 10.9 Progress
Store locally:
- completed topics
- completed units
- studied materials
- bookmarks
- personal notes
- recently viewed
- last opened item
- active filters

Use localStorage initially.

## 11. Design Requirements

### Visual Style
- Professional legal academic aesthetic
- Minimal and premium
- Mobile-first
- Clean cards
- Soft corners
- Minimal shadows
- No clutter
- No generic AI dashboard feel
- No heavy gradients

### Palette
- Deep maroon: #7E0D0D
- Dark maroon: #5B0909
- Soft blush: #FDF5F5
- White: #FFFFFF
- Navy text: #1B2A44
- Primary text: #171717
- Secondary text: #667085
- Border: #EADDDD
- Available accent: #315C4C
- Coming soon accent: #FFF4D6

### Typography
Use Inter, Manrope, or DM Sans.

### Mobile Requirements
- Fully usable at 360px width
- Fixed bottom navigation
- Sticky mobile header
- Single-column cards
- Horizontal filter chips
- No horizontal overflow
- 44px minimum touch targets

### Desktop Requirements
- Left sidebar
- Centered content width
- Two or three-column subject grids
- Breadcrumbs
- Optional right-side progress panel

## 12. Accessibility

- Semantic HTML
- Keyboard navigation
- Visible focus states
- ARIA labels
- Screen-reader-friendly accordions
- WCAG contrast
- Status must not depend only on color
- Minimum 44x44 touch targets

## 13. Technical Requirements

Preferred stack:
- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide React
- Framer Motion for subtle transitions only
- localStorage

Alternative: Next.js App Router is acceptable if selected at project start.

## 14. Suggested Data Model

```ts
interface LawCourse {
  id: string;
  name: string;
  durationYears: number;
  totalSemesters: number;
  years: AcademicYear[];
}

interface AcademicYear {
  year: number;
  semesters: Semester[];
}

interface Semester {
  number: number;
  courseCode?: string;
  subjects: LawSubject[];
}

interface LawSubject {
  id: string;
  name: string;
  shortName?: string;
  paperCode?: string;
  semester: number;
  year: number;
  credits?: number;
  maxMarks?: number;
  examDurationHours?: number;
  objective?: string;
  units: LawUnit[];
  readings?: Reading[];
  leadingCases?: LeadingCase[];
  practicalOrClinical?: boolean;
}

interface LawUnit {
  id: string;
  number: number;
  title: string;
  topics: string[];
  materialStatus: 'available' | 'coming-soon';
  materials?: StudyMaterial[];
}

interface StudyMaterial {
  id: string;
  title: string;
  subjectId: string;
  semester: number;
  unitId?: string;
  type: 'notes' | 'pdf' | 'case-law' | 'bare-act' | 'assignment' | 'question-paper' | 'other';
  fileFormat?: string;
  filePath?: string;
  fileSize?: string;
  description?: string;
  keywords?: string[];
  isAvailable: boolean;
}
```

## 15. Suggested Project Structure

```text
src/
  app/
  components/
  data/
    course.ts
    years/
      year-1/
      year-2/
      year-3/
      year-4/
      year-5/
    study-material/
      semester-6-materials.ts
  hooks/
  layouts/
  pages/
  routes/
  services/
  stores/
  types/
  utils/

public/
  study-material/
    semester-6/
```

## 16. Acceptance Criteria

The product is accepted when:
- All 10 semesters exist
- All official subjects are present
- Every subject has a dedicated page
- Unit accordions work
- Semester 6 study material can be opened from real files
- Other semesters show official units and Coming Soon states
- Search works across syllabus and materials
- Bookmarks work
- Progress works
- Personal notes work
- Recently viewed works
- Mobile layout works at 360px
- No dead buttons
- No lorem ipsum
- No fake files
- No runtime local Windows paths
- App deploys successfully to Vercel
