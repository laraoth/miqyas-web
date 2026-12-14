import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import {
  mapPendingSessionResult,
  mapSessionResultFromApi,
} from '../mappers/resultPublicationMapper.js'

function readErrorCode(error) {
  const payload = error?.response?.data?.error
  const code =
    (typeof payload === 'object' ? payload?.code : payload) ?? error?.response?.data?.code ?? ''
  return String(code).trim().toLowerCase()
}

function isMissingResultError(error) {
  const status = error?.response?.status
  const code = readErrorCode(error)
  return code === 'result_not_ready' || code === 'result_not_found' || status === 404
}

export async function getSessionResult(sessionId, context = {}) {
  try {
    const resultResponse = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.RESULT(sessionId))
    return mapSessionResultFromApi(resultResponse.data, resultResponse.data, {
      ...context,
      sessionId,
    })
  } catch (error) {
    if (isMissingResultError(error)) {
      return mapPendingSessionResult({ ...context, sessionId })
    }
    throw error
  }
}

export async function getPublicationStatus(sessionId) {
  try {
    const response = await get(
      ENDPOINTS.TENANT.EXAM_SESSIONS.RESULT_PUBLICATION_STATUS(sessionId),
    )
    return response.data?.data ?? response.data
  } catch (error) {
    if (isMissingResultError(error)) {
      return { publication_status: 'unpublished', result_status: null }
    }
    throw error
  }
}

export async function publishSessionResult(sessionId, context = {}) {
  const response = await post(ENDPOINTS.TENANT.EXAM_SESSIONS.RESULT_PUBLISH(sessionId))
  return mapSessionResultFromApi(response.data, response.data, {
    ...context,
    sessionId,
  })
}
