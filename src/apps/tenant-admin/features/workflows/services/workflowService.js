import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import {
  mapWorkflowFormToApi,
  mapWorkflowFromApi,
  mapWorkflowsListFromApi,
} from '../mappers/workflowMapper.js'

export async function listWorkflows({
  page = 1,
  perPage = 15,
  status,
  workflowType,
} = {}) {
  const params = { page, per_page: perPage }
  if (status) params.status = status
  if (workflowType) params.workflow_type = workflowType

  const response = await get(ENDPOINTS.TENANT.WORKFLOWS.LIST, { params })
  return mapWorkflowsListFromApi(response.data)
}

export async function createWorkflow(form) {
  const response = await post(
    ENDPOINTS.TENANT.WORKFLOWS.CREATE,
    mapWorkflowFormToApi(form),
  )
  return mapWorkflowFromApi(response.data?.data ?? response.data)
}

export async function getWorkflow(workflowId) {
  const response = await get(ENDPOINTS.TENANT.WORKFLOWS.DETAIL(workflowId))
  return mapWorkflowFromApi(response.data?.data ?? response.data)
}

export async function approveWorkflow(workflowId) {
  const response = await post(ENDPOINTS.TENANT.WORKFLOWS.APPROVE(workflowId))
  return mapWorkflowFromApi(response.data?.data ?? response.data)
}

export async function rejectWorkflow(workflowId) {
  const response = await post(ENDPOINTS.TENANT.WORKFLOWS.REJECT(workflowId))
  return mapWorkflowFromApi(response.data?.data ?? response.data)
}
