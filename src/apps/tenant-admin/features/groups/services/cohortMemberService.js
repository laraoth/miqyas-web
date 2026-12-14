import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, post } from '@/common/services/apiClient.js'
import {
  mapAddMemberToApi,
  mapCohortMemberFromApi,
  mapCohortMemberListFromApi,
} from '../mappers/cohortMemberMapper.js'

export async function listCohortMembers(cohortId) {
  const response = await get(ENDPOINTS.TENANT.COHORTS.MEMBERS(cohortId))
  return mapCohortMemberListFromApi(response.data)
}

export async function addCohortMember(cohortId, userId, membershipRole = 'member') {
  const response = await post(
    ENDPOINTS.TENANT.COHORTS.MEMBERS(cohortId),
    mapAddMemberToApi(userId, membershipRole),
  )

  return mapCohortMemberFromApi(response.data?.data ?? response.data)
}

export async function removeCohortMember(cohortId, userId) {
  await del(ENDPOINTS.TENANT.COHORTS.MEMBER(cohortId, userId))
}
