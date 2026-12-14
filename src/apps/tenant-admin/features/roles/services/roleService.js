import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCreateRoleFormToApi,
  mapRoleDetailFromApi,
  mapRoleListFromApi,
  mapUpdateRoleFormToApi,
} from '../mappers/roleMapper.js'

export async function listRoles() {
  const response = await get(ENDPOINTS.TENANT.ROLES.LIST)
  return mapRoleListFromApi(response.data)
}

export async function createRole(form) {
  const response = await post(
    ENDPOINTS.TENANT.ROLES.CREATE,
    mapCreateRoleFormToApi(form),
  )
  return mapRoleDetailFromApi(response.data)
}

export async function updateRole(roleId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.ROLES.UPDATE(roleId),
    mapUpdateRoleFormToApi(form),
  )
  return mapRoleDetailFromApi(response.data)
}

export async function deleteRole(roleId) {
  await del(ENDPOINTS.TENANT.ROLES.DELETE(roleId))
}

export async function assignRoleToUser(roleId, userId) {
  await post(ENDPOINTS.TENANT.ROLES.ASSIGN(roleId, userId))
}

export async function unassignRoleFromUser(roleId, userId) {
  await del(ENDPOINTS.TENANT.ROLES.UNASSIGN(roleId, userId))
}
