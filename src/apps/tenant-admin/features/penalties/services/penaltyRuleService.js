import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCreateRuleFormToApi,
  mapPenaltyRuleDetailFromApi,
  mapPenaltyRuleListFromApi,
  mapUpdateRuleFormToApi,
} from '../mappers/penaltyRuleMapper.js'

export async function listPenaltyRules() {
  const response = await get(ENDPOINTS.TENANT.PENALTY_RULES.LIST)
  return mapPenaltyRuleListFromApi(response.data)
}

export async function getPenaltyRule(ruleId) {
  const response = await get(ENDPOINTS.TENANT.PENALTY_RULES.DETAIL(ruleId))
  return mapPenaltyRuleDetailFromApi(response.data)
}

export async function createPenaltyRule(form) {
  const response = await post(
    ENDPOINTS.TENANT.PENALTY_RULES.CREATE,
    mapCreateRuleFormToApi(form),
  )
  return mapPenaltyRuleDetailFromApi(response.data)
}

export async function updatePenaltyRule(ruleId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.PENALTY_RULES.UPDATE(ruleId),
    mapUpdateRuleFormToApi(form),
  )
  return mapPenaltyRuleDetailFromApi(response.data)
}

export async function deletePenaltyRule(ruleId) {
  await del(ENDPOINTS.TENANT.PENALTY_RULES.DELETE(ruleId))
}

export async function activatePenaltyRule(ruleId) {
  const response = await post(ENDPOINTS.TENANT.PENALTY_RULES.ACTIVATE(ruleId))
  return mapPenaltyRuleDetailFromApi(response.data)
}

export async function deactivatePenaltyRule(ruleId) {
  const response = await post(ENDPOINTS.TENANT.PENALTY_RULES.DEACTIVATE(ruleId))
  return mapPenaltyRuleDetailFromApi(response.data)
}
