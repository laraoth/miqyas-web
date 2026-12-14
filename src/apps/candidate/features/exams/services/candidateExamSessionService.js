import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import {
  mapCandidateResultFromApi,
  mapCurrentQuestionFromApi,
  mapExamSessionFromApi,
  mapMcqResponseToApi,
  mapShortAnswerResponseToApi,
  mapUnavailableCandidateResult,
} from '../mappers/candidateExamSessionMapper.js'

export async function startExamSession(examId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.START, {
    exam_id: examId,
  })
  return mapExamSessionFromApi(response.data)
}

export async function getExamSession(sessionId) {
  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.DETAIL(sessionId))
  return mapExamSessionFromApi(response.data)
}

export async function getCurrentQuestion(sessionId) {
  const response = await get(
    ENDPOINTS.TENANT.EXAM_SESSIONS.CURRENT_QUESTION(sessionId),
  )
  return mapCurrentQuestionFromApi(response.data)
}

export async function sendExamSessionHeartbeat(sessionId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.HEARTBEAT(sessionId))
  return mapExamSessionFromApi(response.data)
}

export async function submitExamSessionResponse(sessionId, payload) {
  const body =
    payload.responseType === 'short_answer'
      ? mapShortAnswerResponseToApi(payload)
      : mapMcqResponseToApi(payload)

  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.RESPONSES(sessionId), body)
  return mapExamSessionFromApi(response.data)
}

export async function completeExamSession(sessionId) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.COMPLETE(sessionId))
  return mapExamSessionFromApi(response.data)
}

function readApiErrorCode(error) {
  const payload = error?.response?.data?.error
  const code =
    (typeof payload === 'object' ? payload?.code : payload) ?? error?.response?.data?.code ?? ''
  return String(code).trim().toLowerCase()
}

function isResultStillCalculating(error) {
  const status = error?.response?.status
  const code = readApiErrorCode(error)
  return (
    code === 'result_not_ready' ||
    code === 'result_not_found' ||
    status === 404
  )
}

export async function getExamSessionResult(sessionId) {
  try {
    const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.RESULT(sessionId))
    return mapCandidateResultFromApi(response.data, { sessionId })
  } catch (requestError) {
    const status = requestError?.response?.status
    if (status === 403 || status === 404) {
      const calculating = isResultStillCalculating(requestError)
      return mapUnavailableCandidateResult(sessionId, {
        calculating,
        unavailableReason: calculating || status === 404 ? 'not_ready' : 'unpublished',
      })
    }
    throw requestError
  }
}
