import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get } from '@/common/services/apiClient.js'
import {
  mapExamFromApi,
  mapExamListFromApi,
} from '@/apps/tenant-admin/features/exams/mappers/examMapper.js'
import {
  filterAvailableExams,
  mapCandidateExam,
  mapCandidateExamList,
} from '../mappers/candidateExamMapper.js'

export async function listCandidateExams() {
  const response = await get(ENDPOINTS.TENANT.EXAMS.LIST)
  const exams = mapCandidateExamList(mapExamListFromApi(response.data))
  return filterAvailableExams(exams)
}

export async function getCandidateExam(examId) {
  const response = await get(ENDPOINTS.TENANT.EXAMS.DETAIL(examId))
  const raw = response.data?.data ?? response.data
  return mapCandidateExam(mapExamFromApi(raw), raw)
}
