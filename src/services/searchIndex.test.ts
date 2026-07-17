import { describe, expect, it } from 'vitest'
import { lawCourse } from '../data/course'
import { allStudyMaterials } from '../data/study-material'
import { buildSearchIndex, searchRecords } from './searchIndex'

describe('search index', () => {
  const index = buildSearchIndex(lawCourse, allStudyMaterials)

  it('indexes subjects, units, topics, readings, and materials', () => {
    const types = new Set(index.map((record) => record.type))
    expect(types.has('subject')).toBe(true)
    expect(types.has('unit')).toBe(true)
    expect(types.has('topic')).toBe(true)
    expect(types.has('reading')).toBe(true)
    expect(types.has('material')).toBe(true)
  })

  it('returns no results for an empty query', () => {
    expect(searchRecords(index, '   ')).toHaveLength(0)
  })

  it('finds the Jurisprudence subject by paper code context', () => {
    const results = searchRecords(index, 'jurisprudence')
    const subjectHit = results.find(
      (record) => record.type === 'subject' && record.title === 'Jurisprudence',
    )
    expect(subjectHit).toBeDefined()
    expect(subjectHit?.availability).toBe('available')
  })

  it('finds Semester 6 study material by keyword', () => {
    const results = searchRecords(index, 'penal code')
    expect(results.some((record) => record.type === 'material')).toBe(true)
  })
})
