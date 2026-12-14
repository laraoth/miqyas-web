import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import { mapSanctionFromApi, mapSanctionListFromApi } from '../mappers/sanctionMapper.js'

export async function listSessionSanctions(sessionId, context = {}) {
  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.SANCTIONS(sessionId))
  return mapSanctionListFromApi(response.data, { ...context, sessionId })
}

export async function voidSanction(sanctionId, reason) {
  const response = await post(ENDPOINTS.TENANT.SANCTIONS.VOID(sanctionId), { reason })
  return (
    mapSanctionFromApi(response.data?.data ?? response.data) ?? {
      id: sanctionId,
      status: 'voided',
      voidReason: reason,
    }
  )
}
