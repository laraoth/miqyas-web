import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, patch } from '@/common/services/apiClient.js'
import {
  mapPoliciesFormToApi,
  mapPoliciesFromApi,
} from '../mappers/securityPolicyMapper.js'

export async function getSecurityPolicies() {
  const response = await get(ENDPOINTS.TENANT.SECURITY.POLICIES)
  return mapPoliciesFromApi(response.data)
}

export async function updateSecurityPolicies(form) {
  const response = await patch(
    ENDPOINTS.TENANT.SECURITY.POLICIES,
    mapPoliciesFormToApi(form),
  )
  return mapPoliciesFromApi(response.data)
}
