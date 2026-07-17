import type { LawCourse, SearchRecord, StudyMaterial } from '../types'

export function buildSearchIndex(
  course: LawCourse,
  materials: StudyMaterial[],
): SearchRecord[] {
  const records: SearchRecord[] = []

  for (const academicYear of course.years) {
    for (const semester of academicYear.semesters) {
      for (const subject of semester.subjects) {
        const subjectRoute = `/year/${academicYear.year}/semester/${semester.number}/${subject.slug}`

        records.push({
          id: subject.id,
          title: subject.name,
          subtitle: subject.paperCode ? `Paper ${subject.paperCode}` : undefined,
          body: [subject.objective, ...subject.units.map((unit) => unit.title)]
            .filter(Boolean)
            .join(' '),
          type: 'subject',
          year: academicYear.year,
          semester: semester.number,
          subjectId: subject.id,
          route: subjectRoute,
          availability: subject.materialStatus,
        })

        for (const unit of subject.units) {
          records.push({
            id: unit.id,
            title: unit.title,
            subtitle: `${subject.name} · Unit ${unit.number}`,
            body: unit.topics.join(' '),
            type: 'unit',
            year: academicYear.year,
            semester: semester.number,
            subjectId: subject.id,
            unitId: unit.id,
            route: subjectRoute,
            availability: unit.materialStatus,
          })

          unit.topics.forEach((topic, index) => {
            records.push({
              id: `${unit.id}-topic-${index + 1}`,
              title: topic,
              subtitle: `${subject.name} · Unit ${unit.number}`,
              body: topic,
              type: 'topic',
              year: academicYear.year,
              semester: semester.number,
              subjectId: subject.id,
              unitId: unit.id,
              route: subjectRoute,
              availability: unit.materialStatus,
            })
          })
        }

        for (const reading of subject.readings ?? []) {
          records.push({
            id: reading.id,
            title: reading.citation,
            subtitle: `${subject.name} · Suggested Reading`,
            body: reading.citation,
            type: 'reading',
            year: academicYear.year,
            semester: semester.number,
            subjectId: subject.id,
            route: subjectRoute,
            availability: subject.materialStatus,
          })
        }

        for (const leadingCase of subject.leadingCases ?? []) {
          records.push({
            id: leadingCase.id,
            title: leadingCase.title,
            subtitle: leadingCase.citation ?? `${subject.name} · Leading Case`,
            body: `${leadingCase.title} ${leadingCase.citation ?? ''}`,
            type: 'case',
            year: academicYear.year,
            semester: semester.number,
            subjectId: subject.id,
            route: subjectRoute,
            availability: subject.materialStatus,
          })
        }
      }
    }
  }

  for (const material of materials) {
    records.push({
      id: material.id,
      title: material.title,
      subtitle: material.description,
      body: [material.title, material.description, ...material.keywords]
        .filter(Boolean)
        .join(' '),
      type: 'material',
      year: material.year,
      semester: material.semester,
      subjectId: material.subjectId,
      unitId: material.unitId,
      route: `/study-material/semester/${material.semester}`,
      availability: material.isAvailable ? 'available' : 'coming-soon',
    })
  }

  return records
}

export function searchRecords(index: SearchRecord[], query: string): SearchRecord[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  const terms = normalized.split(/\s+/).filter(Boolean)

  return index
    .map((record) => {
      const haystack = `${record.title} ${record.subtitle ?? ''} ${record.body}`.toLowerCase()
      const matchedTerms = terms.filter((term) => haystack.includes(term))
      if (matchedTerms.length === 0) return null

      const titleMatch = record.title.toLowerCase().includes(normalized)
      const score = matchedTerms.length + (titleMatch ? terms.length : 0)

      return { record, score }
    })
    .filter((entry): entry is { record: SearchRecord; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.record)
}
