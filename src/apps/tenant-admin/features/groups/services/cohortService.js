import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCohortDetailFromApi,
  mapCohortListFromApi,
  mapCreateFormToApi,
  mapUpdateFormToApi,
} from '../mappers/cohortMapper.js'

export async function listCohorts() {
  const response = await get(ENDPOINTS.TENANT.COHORTS.LIST)
  return mapCohortListFromApi(response.data)
}

export async function getCohort(cohortId) {
  const response = await get(ENDPOINTS.TENANT.COHORTS.DETAIL(cohortId))
  return mapCohortDetailFromApi(response.data)
}

export async function createCohort(form) {
  const response = await post(ENDPOINTS.TENANT.COHORTS.CREATE, mapCreateFormToApi(form))
  return mapCohortDetailFromApi(response.data)
}

export async function updateCohort(cohortId, form) {
  const response = await patch(ENDPOINTS.TENANT.COHORTS.UPDATE(cohortId), mapUpdateFormToApi(form))
  return mapCohortDetailFromApi(response.data)
}

export async function deleteCohort(cohortId) {
  await del(ENDPOINTS.TENANT.COHORTS.DELETE(cohortId))
}
