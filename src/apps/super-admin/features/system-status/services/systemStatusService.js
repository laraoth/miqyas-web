import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get } from '@/common/services/apiClient.js'
import { mapSystemStatusFromApi } from '../mappers/systemStatusMapper.js'

export async function getSystemStatus() {
  const response = await get(ENDPOINTS.TENANT.SYSTEM.STATUS)
  return mapSystemStatusFromApi(response.data)
}
