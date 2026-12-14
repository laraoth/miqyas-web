import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import {
  mapExamSessionAdminFromApi,
  mapExamSessionListFromApi,
  mapIngestProctorEventFormToApi,
  mapProctorEventFromApi,
  mapProctorEventListFromApi,
} from '../mappers/examSessionAdminMapper.js'

export async function listExamSessions({
  status,
  examId,
  candidateId,
  page = 1,
  perPage = 50,
} = {}) {
  const params = { page, per_page: perPage }
  if (status) params.status = status
  if (examId) params.exam_id = examId
  if (candidateId) params.candidate_id = candidateId

  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.LIST, { params })
  return mapExamSessionListFromApi(response.data)
}

export async function getExamSessionAdmin(sessionId, context = {}) {
  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.DETAIL(sessionId))
  return mapExamSessionAdminFromApi(response.data, context)
}

export async function listProctorEvents(sessionId) {
  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.PROCTOR_EVENTS(sessionId))
  return mapProctorEventListFromApi(response.data)
}

export async function ingestProctorEvent(sessionId, form) {
  const response = await post(
    ENDPOINTS.TENANT.EXAM_SESSIONS.PROCTOR_EVENTS(sessionId),
    mapIngestProctorEventFormToApi(form),
  )
  return mapProctorEventFromApi(response.data?.data ?? response.data) ?? response.data
}

export async function terminateExamSession(sessionId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.TERMINATE(sessionId))
  return response.data
}

export async function suspendExamSession(sessionId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.SUSPEND(sessionId))
  return response.data
}

export async function resumeExamSession(sessionId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.RESUME(sessionId))
  return response.data
}
