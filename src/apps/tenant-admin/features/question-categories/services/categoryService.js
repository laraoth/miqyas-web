import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapCategoryFromApi,
  mapCategoryTreeFromApi,
  mapCreateCategoryFormToApi,
  mapMoveCategoryFormToApi,
} from '../mappers/categoryMapper.js'

export async function listCategoryTree() {
  const response = await get(ENDPOINTS.TENANT.CATEGORIES.TREE)
  return mapCategoryTreeFromApi(response.data)
}

export async function createCategory(form) {
  const response = await post(
    ENDPOINTS.TENANT.CATEGORIES.CREATE,
    mapCreateCategoryFormToApi(form),
  )
  return mapCategoryFromApi(response.data)
}

export async function moveCategory(categoryId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.CATEGORIES.MOVE(categoryId),
    mapMoveCategoryFormToApi(form),
  )
  return mapCategoryFromApi(response.data)
}

export async function deleteCategory(categoryId) {
  await del(ENDPOINTS.TENANT.CATEGORIES.DELETE(categoryId))
}
