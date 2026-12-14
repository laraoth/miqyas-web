import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCompetencyFromApi,
  mapCompetencyTreeFromApi,
  mapCreateCompetencyFormToApi,
  mapMoveCompetencyFormToApi,
} from '../mappers/competencyMapper.js'

export async function listCompetencyTree() {
  const response = await get(ENDPOINTS.TENANT.COMPETENCIES.TREE)
  return mapCompetencyTreeFromApi(response.data)
}

export async function createCompetency(form) {
  const response = await post(
    ENDPOINTS.TENANT.COMPETENCIES.CREATE,
    mapCreateCompetencyFormToApi(form),
  )
  return mapCompetencyFromApi(response.data)
}

export async function moveCompetency(competencyId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.COMPETENCIES.MOVE(competencyId),
    mapMoveCompetencyFormToApi(form),
  )
  return mapCompetencyFromApi(response.data)
}

export async function deleteCompetency(competencyId) {
  await del(ENDPOINTS.TENANT.COMPETENCIES.DELETE(competencyId))
}
