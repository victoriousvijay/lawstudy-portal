# LawStudy Portal

A modern, mobile-first academic portal for students enrolled in the **B.A. LL.B. Five-Year Integrated Course**.

LawStudy Portal helps students browse the complete course syllabus year-wise, semester-wise, subject-wise, unit-wise, and topic-wise. It also provides a dedicated study-material system for PDFs, notes, bookmarks, personal notes, search, and academic progress tracking.

---

## Overview

LawStudy Portal is designed as a personal academic dashboard for law students.

It is not a university marketing website. It is a functional study companion where students can:

- Browse all 5 academic years
- Access all 10 semesters
- View official subjects and paper codes
- Explore unit-wise syllabus topics
- Open and download study-material PDFs
- Bookmark subjects, units, and materials
- Add personal notes
- Mark topics and units as completed
- Track semester progress
- Search across the complete syllabus
- Continue from the last opened topic

---

## Main Features

### Complete B.A. LL.B. Course Structure

The portal supports the complete five-year integrated course:

- Year 1 — Semester 1 and Semester 2
- Year 2 — Semester 3 and Semester 4
- Year 3 — Semester 5 and Semester 6
- Year 4 — Semester 7 and Semester 8
- Year 5 — Semester 9 and Semester 10

Each semester contains its official subjects, paper codes, units, topics, readings, and related academic information.

### Study Material Hub

A dedicated Study Material section allows students to:

- Browse materials by semester
- Filter materials by subject and unit
- Preview PDFs
- Download original files
- Bookmark useful notes
- Mark materials as studied
- View recently opened materials
- Search material titles and keywords

Only real uploaded study files are shown as available.

For semesters where study material has not yet been uploaded, the portal displays:

> Study Material Coming Soon

### Global Search

Search across:

- Subject names
- Paper codes
- Semester names
- Unit titles
- Syllabus topics
- Study-material titles
- Legal concepts
- Leading cases
- Suggested readings

Search results include direct links to the relevant subject, unit, or study material.

### Progress Tracking

Students can:

- Mark topics as completed
- Mark full units as completed
- Track subject progress
- Track semester progress
- Mark study material as studied
- Continue from the last opened unit
- View recently studied content

Progress is stored locally in the browser using `localStorage`.

### Bookmarks and Personal Notes

Students can bookmark:

- Subjects
- Units
- Topics
- Study materials

They can also write and save personal notes for individual units and subjects.

---

## Current Academic Focus

The initial active academic stage is:

- Course: B.A. LL.B.
- Year: Year 3
- Semester: Semester 6

Semester 6 includes:

- Jurisprudence
- Labour and Industrial Laws II
- Family Law II — Mohammedan Law
- Public International Law II
- Law of Crimes I — Indian Penal Code I

---

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- LocalStorage
- PDF preview and download support

---

## Design Direction

The portal follows a professional legal-academic design system.

### Visual Style

- Mobile-first
- Minimal and professional
- Deep maroon and white theme
- Soft blush background
- Navy headings
- Clean cards
- Accessible accordions
- Subtle shadows
- Clear typography hierarchy
- No unnecessary gradients
- No excessive animations
- No dense university-style tables on mobile

### Responsive Behaviour

#### Mobile

- Fixed bottom navigation
- Sticky page header
- Single-column content
- Scrollable filter chips
- Full-width search
- Touch-friendly controls
- Compatible with 360px-wide screens

#### Desktop

- Left sidebar navigation
- Multi-column subject cards
- Breadcrumb navigation
- Larger readable content area
- Progress overview panels

---

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── syllabus/
│   ├── study-material/
│   ├── progress/
│   └── common/
├── pages/
│   ├── Dashboard/
│   ├── Syllabus/
│   ├── Semester/
│   ├── Subject/
│   ├── StudyMaterial/
│   ├── Search/
│   ├── Bookmarks/
│   ├── Progress/
│   └── Profile/
├── data/
│   ├── course.ts
│   ├── years/
│   └── study-material/
├── hooks/
├── services/
├── types/
├── utils/
├── routes/
└── assets/

public/
└── study-material/
    └── semester-6/
