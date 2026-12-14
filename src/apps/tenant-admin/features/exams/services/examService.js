import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapExamFormToApi,
  mapExamFromApi,
  mapExamListFromApi,
} from '../mappers/examMapper.js'

export async function listExams() {
  const response = await get(ENDPOINTS.TENANT.EXAMS.LIST)
  return mapExamListFromApi(response.data)
}

export async function getExam(examId) {
  const response = await get(ENDPOINTS.TENANT.EXAMS.DETAIL(examId))
  return mapExamFromApi(response.data?.data ?? response.data)
}

export async function createExam(form) {
  const response = await post(ENDPOINTS.TENANT.EXAMS.CREATE, mapExamFormToApi(form))
  return mapExamFromApi(response.data?.data ?? response.data)
}

export async function updateExam(examId, form) {
  const response = await patch(ENDPOINTS.TENANT.EXAMS.UPDATE(examId), mapExamFormToApi(form))
  return mapExamFromApi(response.data?.data ?? response.data)
}

export async function deleteExam(examId) {
  await del(ENDPOINTS.TENANT.EXAMS.DELETE(examId))
}

export async function publishExam(examId) {
  const response = await post(ENDPOINTS.TENANT.EXAMS.PUBLISH(examId))
  return mapExamFromApi(response.data?.data ?? response.data)
}

export async function archiveExam(examId) {
  const response = await post(ENDPOINTS.TENANT.EXAMS.ARCHIVE(examId))
  return mapExamFromApi(response.data?.data ?? response.data)
}
