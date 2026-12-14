import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, post } from '@/common/services/apiClient.js'
import {
  mapCreateEnrollmentFormToApi,
  mapEnrollmentFromApi,
  mapEnrollmentListFromApi,
} from '../mappers/enrollmentMapper.js'

export async function listExamEnrollments(examId, users = []) {
  const response = await get(ENDPOINTS.TENANT.EXAMS.ENROLLMENTS(examId))
  return mapEnrollmentListFromApi(response.data, users)
}

export async function createExamEnrollment(examId, form) {
  const response = await post(
    ENDPOINTS.TENANT.EXAMS.ENROLLMENTS(examId),
    mapCreateEnrollmentFormToApi(form),
  )
  return mapEnrollmentFromApi(response.data?.data ?? response.data)
}

export async function deleteExamEnrollment(examId, enrollmentId) {
  await del(ENDPOINTS.TENANT.EXAMS.ENROLLMENT(examId, enrollmentId))
}
