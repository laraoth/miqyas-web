import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { CENTRAL_REQUEST_CONFIG, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCreateFormToApi,
  mapTenantDetailFromApi,
  mapTenantListFromApi,
  mapUpdateFormToApi,
} from '../mappers/tenantMapper.js'

export async function listTenants() {
  const response = await get(ENDPOINTS.CENTRAL.TENANTS.LIST, CENTRAL_REQUEST_CONFIG)
  return mapTenantListFromApi(response.data)
}

export async function getTenant(tenantId) {
  const response = await get(
    ENDPOINTS.CENTRAL.TENANTS.DETAIL(tenantId),
    CENTRAL_REQUEST_CONFIG,
  )
  return mapTenantDetailFromApi(response.data)
}

export async function createTenant(form) {
  const response = await post(
    ENDPOINTS.CENTRAL.TENANTS.CREATE,
    mapCreateFormToApi(form),
    CENTRAL_REQUEST_CONFIG,
  )

  return mapTenantDetailFromApi(response.data)
}

export async function updateTenant(tenantId, form) {
  const response = await patch(
    ENDPOINTS.CENTRAL.TENANTS.UPDATE(tenantId),
    mapUpdateFormToApi(form),
    CENTRAL_REQUEST_CONFIG,
  )

  return mapTenantDetailFromApi(response.data)
}

export async function suspendTenant(tenantId) {
  const response = await post(
    ENDPOINTS.CENTRAL.TENANTS.SUSPEND(tenantId),
    {},
    CENTRAL_REQUEST_CONFIG,
  )
  return mapTenantDetailFromApi(response.data)
}

export async function reactivateTenant(tenantId) {
  const response = await post(
    ENDPOINTS.CENTRAL.TENANTS.REACTIVATE(tenantId),
    {},
    CENTRAL_REQUEST_CONFIG,
  )
  return mapTenantDetailFromApi(response.data)
}
