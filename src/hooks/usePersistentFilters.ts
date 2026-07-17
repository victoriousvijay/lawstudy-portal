import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { MaterialFilters, SyllabusFilters } from '../types'

interface PersistedFilters {
  syllabus: SyllabusFilters
  material: MaterialFilters
}

const DEFAULT_FILTERS: PersistedFilters = {
  syllabus: {
    year: 'all',
    semester: 'all',
    subjectId: 'all',
    completion: 'all',
    sort: 'semester',
  },
  material: {
    semester: 'all',
    subjectId: 'all',
    type: 'all',
    availability: 'all',
  },
}

export function usePersistentFilters() {
  const [filters, setFilters] = useLocalStorage<PersistedFilters>(
    STORAGE_KEYS.filters,
    DEFAULT_FILTERS,
  )

  const setSyllabusFilters = (next: Partial<SyllabusFilters>) => {
    setFilters((prev) => ({ ...prev, syllabus: { ...prev.syllabus, ...next } }))
  }

  const setMaterialFilters = (next: Partial<MaterialFilters>) => {
    setFilters((prev) => ({ ...prev, material: { ...prev.material, ...next } }))
  }

  return {
    syllabusFilters: filters.syllabus,
    materialFilters: filters.material,
    setSyllabusFilters,
    setMaterialFilters,
  }
}
