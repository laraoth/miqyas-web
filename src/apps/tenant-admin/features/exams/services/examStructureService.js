import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import {
  mapBlueprintFormToApi,
  mapBlueprintFromApi,
  mapBlueprintListFromApi,
  mapSectionFormToApi,
  mapSectionFromApi,
  mapSectionListFromApi,
} from '../mappers/examStructureMapper.js'

export async function listExamSections(examId) {
  const response = await get(ENDPOINTS.TENANT.EXAMS.SECTIONS(examId))
  return mapSectionListFromApi(response.data)
}

export async function createExamSection(examId, form) {
  const response = await post(
    ENDPOINTS.TENANT.EXAMS.SECTIONS(examId),
    mapSectionFormToApi(form),
  )
  return mapSectionFromApi(response.data?.data ?? response.data)
}

export async function listExamBlueprints(examId) {
  const response = await get(ENDPOINTS.TENANT.EXAMS.BLUEPRINTS(examId))
  return mapBlueprintListFromApi(response.data)
}

export async function createExamBlueprint(examId, form) {
  const response = await post(
    ENDPOINTS.TENANT.EXAMS.BLUEPRINTS(examId),
    mapBlueprintFormToApi(form),
  )
  return mapBlueprintFromApi(response.data?.data ?? response.data)
}

export async function exportExamResults(examId, examCode = 'exam') {
  const response = await get(ENDPOINTS.TENANT.EXAMS.RESULTS_EXPORT(examId), {
    responseType: 'blob',
  })

  const blob = response.data instanceof Blob
    ? response.data
    : new Blob([response.data], { type: 'text/csv;charset=utf-8' })

  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  const safeCode = String(examCode || 'exam').replace(/[^\w.-]+/g, '_')
  link.href = url
  link.download = `${safeCode}-results.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}
