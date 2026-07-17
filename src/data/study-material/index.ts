import type { StudyMaterial } from '../../types'
import { semester6Materials } from './semester-6-materials'

export const allStudyMaterials: StudyMaterial[] = [...semester6Materials]

export function getMaterialsForSubject(subjectId: string): StudyMaterial[] {
  return allStudyMaterials.filter((material) => material.subjectId === subjectId)
}

export function getMaterialsForSemester(semesterNumber: number): StudyMaterial[] {
  return allStudyMaterials.filter((material) => material.semester === semesterNumber)
}

export function getMaterialById(materialId: string): StudyMaterial | undefined {
  return allStudyMaterials.find((material) => material.id === materialId)
}
