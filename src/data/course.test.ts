import { describe, expect, it } from 'vitest'
import {
  countTotalUnits,
  getAllSemesters,
  getAllSubjects,
  getSemester,
  getSubjectBySlug,
  getSubjectRoute,
  lawCourse,
} from './course'

describe('lawCourse data integrity', () => {
  it('has exactly 10 semesters across 5 years', () => {
    expect(lawCourse.totalSemesters).toBe(10)
    expect(getAllSemesters()).toHaveLength(10)
    expect(lawCourse.years).toHaveLength(5)
  })

  it('has 5 subjects in every semester', () => {
    for (const semester of getAllSemesters()) {
      expect(semester.subjects).toHaveLength(5)
    }
  })

  it('marks only Semester 6 subjects as available', () => {
    for (const subject of getAllSubjects()) {
      if (subject.semester === 6) {
        expect(subject.materialStatus).toBe('available')
      } else {
        expect(subject.materialStatus).toBe('coming-soon')
      }
    }
  })

  it('gives every subject and unit a stable, unique id', () => {
    const subjects = getAllSubjects()
    const subjectIds = subjects.map((subject) => subject.id)
    expect(new Set(subjectIds).size).toBe(subjectIds.length)

    const unitIds = subjects.flatMap((subject) => subject.units.map((unit) => unit.id))
    expect(new Set(unitIds).size).toBe(unitIds.length)
  })

  it('resolves a subject by semester and slug', () => {
    const subject = getSubjectBySlug(6, 'jurisprudence')
    expect(subject?.name).toBe('Jurisprudence')
    expect(subject?.paperCode).toBe('1081')
  })

  it('builds the expected subject route', () => {
    const subject = getSubjectBySlug(6, 'jurisprudence')
    expect(subject && getSubjectRoute(subject)).toBe('/year/3/semester/6/jurisprudence')
  })

  it('counts total units across a subject list', () => {
    const semester6 = getSemester(6)
    expect(semester6 && countTotalUnits(semester6.subjects)).toBe(25)
  })
})
