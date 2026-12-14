import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch } from '@/common/services/apiClient.js'
import { logoutTenant as logoutTenantAuth } from '@/features/auth/services/authService.js'
import {
  mapPermissionsFromApi,
  mapProfileFormToApi,
  mapProfileFromApi,
  mapSessionListFromApi,
  mergeLoginUserWithProfile,
} from '../mappers/identityMapper.js'

export async function getProfile() {
  const response = await get(ENDPOINTS.TENANT.IDENTITY.PROFILE)
  return mapProfileFromApi(response.data)
}

export async function updateProfile(form) {
  const response = await patch(ENDPOINTS.TENANT.IDENTITY.PROFILE, mapProfileFormToApi(form))
  return mapProfileFromApi(response.data)
}

export async function getPermissions() {
  const response = await get(ENDPOINTS.TENANT.IDENTITY.PERMISSIONS)
  return mapPermissionsFromApi(response.data)
}

export async function listIdentitySessions() {
  const response = await get(ENDPOINTS.TENANT.IDENTITY.SESSIONS)
  return mapSessionListFromApi(response.data)
}

export async function revokeIdentitySession(sessionId) {
  await del(ENDPOINTS.TENANT.IDENTITY.SESSION(sessionId))
}

export async function revokeAllIdentitySessions() {
  await del(ENDPOINTS.TENANT.IDENTITY.SESSIONS_ALL)
}

export async function bootstrapTenantIdentity(loginUser) {
  const [profile, permissionsData] = await Promise.all([getProfile(), getPermissions()])

  return {
    user: mergeLoginUserWithProfile(loginUser, profile, permissionsData.roles),
    permissions: permissionsData.permissions,
    roles: permissionsData.roles,
  }
}

export async function logoutTenant(sessionId) {
  await logoutTenantAuth(sessionId)
}
