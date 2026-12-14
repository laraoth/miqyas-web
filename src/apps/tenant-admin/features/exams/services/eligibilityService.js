import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCreateEligibilityFormToApi,
  mapEligibilityChainDetailFromApi,
  mapEligibilityChainListFromApi,
  mapUpdateEligibilityFormToApi,
} from '../mappers/eligibilityMapper.js'

export async function listEligibilityChains(examId, exams = []) {
  const response = await get(ENDPOINTS.TENANT.ELIGIBILITY_CHAINS.LIST, {
    params: { exam_id: examId },
  })
  return mapEligibilityChainListFromApi(response.data, exams)
}

export async function getEligibilityChain(chainId, exams = []) {
  const response = await get(ENDPOINTS.TENANT.ELIGIBILITY_CHAINS.DETAIL(chainId))
  return mapEligibilityChainDetailFromApi(response.data, exams)
}

export async function createEligibilityChain(examId, form) {
  const response = await post(
    ENDPOINTS.TENANT.ELIGIBILITY_CHAINS.CREATE,
    mapCreateEligibilityFormToApi(examId, form),
  )
  return mapEligibilityChainDetailFromApi(response.data)
}

export async function updateEligibilityChain(chainId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.ELIGIBILITY_CHAINS.UPDATE(chainId),
    mapUpdateEligibilityFormToApi(form),
  )
  return mapEligibilityChainDetailFromApi(response.data)
}

export async function deleteEligibilityChain(chainId) {
  await del(ENDPOINTS.TENANT.ELIGIBILITY_CHAINS.DELETE(chainId))
}
