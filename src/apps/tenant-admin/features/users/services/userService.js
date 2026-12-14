import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, patch, post } from '@/common/services/apiClient.js'
import {
  assignRoleToUser,
  listRoles,
} from '@/apps/tenant-admin/features/roles/services/roleService.js'
import {
  mapCreateUserFormToApi,
  mapInviteUserFormToApi,
  mapResetPasswordFormToApi,
  mapUpdateUserFormToApi,
  mapUserDetailFromApi,
  mapUserFromApi,
  mapUserListFromApi,
} from '../mappers/userMapper.js'

/** Seeded Spatie role names expected per user_type. */
const DEFAULT_ROLE_BY_USER_TYPE = {
  examinee: 'Candidate',
  candidate: 'Candidate',
  evaluator: 'Technical Evaluator',
  proctor: 'Proctor',
  tenant_admin: 'Tenant Admin',
}

function normalizeRoleName(value) {
  return String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

function extractCreatedUserId(payload) {
  return payload?.id ?? payload?.user_id ?? null
}

async function assignDefaultRoleForUserType(userId, userType) {
  if (!userId || !userType) return false

  const targetName = DEFAULT_ROLE_BY_USER_TYPE[String(userType).toLowerCase()]
  if (!targetName) return false

  const roles = await listRoles()
  const role = roles.find(
    (entry) => normalizeRoleName(entry.name) === normalizeRoleName(targetName),
  )

  if (!role?.id) return false

  await assignRoleToUser(role.id, userId)
  return true
}

export async function listUsers() {
  const response = await get(ENDPOINTS.TENANT.USERS.LIST)
  return mapUserListFromApi(response.data)
}

export async function getUser(userId) {
  const response = await get(ENDPOINTS.TENANT.USERS.DETAIL(userId))
  return mapUserDetailFromApi(response.data)
}

export async function createUser(form) {
  const response = await post(ENDPOINTS.TENANT.USERS.CREATE, mapCreateUserFormToApi(form))
  const payload = response.data?.data ?? response.data
  const userId = extractCreatedUserId(payload)
  const user = mapUserFromApi({ ...payload, id: userId })

  if (userId) {
    try {
      await assignDefaultRoleForUserType(userId, form.userType)
    } catch (roleError) {
      if (import.meta.env.DEV) {
        console.warn('[Users] Default role assignment failed', roleError)
      }
    }
  }

  return user
}

export async function inviteUser(form) {
  const response = await post(ENDPOINTS.TENANT.USERS.INVITE, mapInviteUserFormToApi(form))
  const payload = response.data?.data ?? response.data
  const userId = extractCreatedUserId(payload)

  if (userId) {
    try {
      await assignDefaultRoleForUserType(userId, form.userType)
    } catch (roleError) {
      if (import.meta.env.DEV) {
        console.warn('[Users] Default role assignment failed', roleError)
      }
    }
  }

  return payload
}

export async function updateUser(userId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.USERS.UPDATE(userId),
    mapUpdateUserFormToApi(form),
  )
  return mapUserDetailFromApi(response.data)
}

export async function deactivateUser(userId) {
  await post(ENDPOINTS.TENANT.USERS.DEACTIVATE(userId))
}

export async function resetUserPassword(userId, form) {
  await post(
    ENDPOINTS.TENANT.USERS.RESET_PASSWORD(userId),
    mapResetPasswordFormToApi(form),
  )
}
