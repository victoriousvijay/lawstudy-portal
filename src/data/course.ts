import type { AcademicYear, LawCourse, LawSubject, LawUnit, LeadingCase, Semester } from '../types'
import { semester1Subjects } from './years/semester-1'
import { semester2Subjects } from './years/semester-2'
import { semester3Subjects } from './years/semester-3'
import { semester4Subjects } from './years/semester-4'
import { semester5Subjects } from './years/semester-5'
import { semester6Subjects } from './years/semester-6'
import { semester7Subjects } from './years/semester-7'
import { semester8Subjects } from './years/semester-8'
import { semester9Subjects } from './years/semester-9'
import { semester10Subjects } from './years/semester-10'

function semester(number: number, year: number, courseCode: string, subjects: LawSubject[]): Semester {
  return {
    id: `semester-${number}`,
    number,
    year,
    courseCode,
    title: `Semester ${number}`,
    subjects,
  }
}

export const lawCourse: LawCourse = {
  id: 'ba-llb-five-year',
  name: 'B.A. LL.B.',
  subtitle: 'Five-Year Integrated Course',
  durationYears: 5,
  totalSemesters: 10,
  years: [
    {
      year: 1,
      label: 'Year 1',
      semesters: [
        semester(1, 1, '103', semester1Subjects),
        semester(2, 1, '104', semester2Subjects),
      ],
    },
    {
      year: 2,
      label: 'Year 2',
      semesters: [
        semester(3, 2, '105', semester3Subjects),
        semester(4, 2, '106', semester4Subjects),
      ],
    },
    {
      year: 3,
      label: 'Year 3',
      semesters: [
        semester(5, 3, '107', semester5Subjects),
        semester(6, 3, '108', semester6Subjects),
      ],
    },
    {
      year: 4,
      label: 'Year 4',
      semesters: [
        semester(7, 4, '109', semester7Subjects),
        semester(8, 4, '110', semester8Subjects),
      ],
    },
    {
      year: 5,
      label: 'Year 5',
      semesters: [
        semester(9, 5, '111', semester9Subjects),
        semester(10, 5, '112', semester10Subjects),
      ],
    },
  ],
}

export function getAllSemesters(): Semester[] {
  return lawCourse.years.flatMap((year) => year.semesters)
}

export function getAllSubjects(): LawSubject[] {
  return getAllSemesters().flatMap((sem) => sem.subjects)
}

export function getAcademicYear(year: number): AcademicYear | undefined {
  return lawCourse.years.find((academicYear) => academicYear.year === year)
}

export function getSemester(semesterNumber: number): Semester | undefined {
  return getAllSemesters().find((sem) => sem.number === semesterNumber)
}

export function getSubjectBySlug(
  semesterNumber: number,
  slug: string,
): LawSubject | undefined {
  return getSemester(semesterNumber)?.subjects.find((subject) => subject.slug === slug)
}

export function getSubjectById(subjectId: string): LawSubject | undefined {
  return getAllSubjects().find((subject) => subject.id === subjectId)
}

export function getUnitById(unitId: string): LawUnit | undefined {
  for (const subject of getAllSubjects()) {
    const unit = subject.units.find((u) => u.id === unitId)
    if (unit) return unit
  }
  return undefined
}

export function getSubjectRoute(subject: LawSubject): string {
  return `/year/${subject.year}/semester/${subject.semester}/${subject.slug}`
}

export function countTotalUnits(subjects: LawSubject[]): number {
  return subjects.reduce((total, subject) => total + subject.units.length, 0)
}

export interface CaseWithContext {
  case: LeadingCase
  subject: LawSubject
}

export function getAllLeadingCases(): CaseWithContext[] {
  return getAllSubjects().flatMap((subject) =>
    (subject.leadingCases ?? []).map((leadingCase) => ({ case: leadingCase, subject })),
  )
}
