import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { del, get, patch, post } from '@/common/services/apiClient.js'
import {
  mapBulkImportResultFromApi,
  mapLinkCompetencyFormToApi,
  mapPsychometricsFormToApi,
  mapQuestionCompetencyFromApi,
  mapQuestionCompetencyListFromApi,
  mapQuestionFormToApi,
  mapQuestionFromApi,
  mapQuestionsListFromApi,
} from '../mappers/questionMapper.js'
import { BOOTSTRAP_PSYCHOMETRICS } from '../constants/questionConstants.js'

export async function listQuestions({ page = 1, perPage = 15 } = {}) {
  const response = await get(ENDPOINTS.TENANT.QUESTIONS.LIST, {
    params: { page, per_page: perPage },
  })
  return mapQuestionsListFromApi(response.data)
}

export async function getQuestion(questionId) {
  const response = await get(ENDPOINTS.TENANT.QUESTIONS.DETAIL(questionId))
  return mapQuestionFromApi(response.data?.data ?? response.data)
}

export async function createQuestion(form) {
  const response = await post(
    ENDPOINTS.TENANT.QUESTIONS.CREATE,
    mapQuestionFormToApi(form),
  )
  return mapQuestionFromApi(response.data?.data ?? response.data)
}

export async function updateQuestion(questionId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.QUESTIONS.UPDATE(questionId),
    mapQuestionFormToApi(form),
  )
  return mapQuestionFromApi(response.data?.data ?? response.data)
}

export async function deleteQuestion(questionId) {
  await del(ENDPOINTS.TENANT.QUESTIONS.DELETE(questionId))
}

export async function bulkImportQuestions(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await post(ENDPOINTS.TENANT.QUESTIONS.BULK_IMPORT, formData)
  return mapBulkImportResultFromApi(response.data)
}

export async function listQuestionCompetencies(questionId) {
  const response = await get(ENDPOINTS.TENANT.QUESTIONS.COMPETENCIES(questionId))
  return mapQuestionCompetencyListFromApi(response.data)
}

export async function linkQuestionCompetency(questionId, form) {
  const response = await post(
    ENDPOINTS.TENANT.QUESTIONS.COMPETENCIES(questionId),
    mapLinkCompetencyFormToApi(form),
  )
  return mapQuestionCompetencyFromApi(response.data?.data ?? response.data)
}

export async function approveQuestionVersion(versionId) {
  const response = await post(ENDPOINTS.TENANT.QUESTION_VERSIONS.APPROVE(versionId))
  return response.data?.data ?? response.data
}

export async function updateQuestionPsychometrics(versionId, form) {
  const response = await patch(
    ENDPOINTS.TENANT.QUESTION_VERSIONS.PSYCHOMETRICS(versionId),
    mapPsychometricsFormToApi(form),
  )
  return response.data?.data ?? response.data
}

export async function bootstrapQuestionPsychometrics(versionId) {
  return updateQuestionPsychometrics(versionId, BOOTSTRAP_PSYCHOMETRICS)
}

/** Resolve version_id from list item or detail fetch when missing. */
export async function ensureQuestionVersionId(question) {
  if (question?.versionId) return question.versionId

  if (!question?.id) {
    throw new Error('معرّف السؤال غير موجود.')
  }

  const detail = await getQuestion(question.id)
  if (!detail?.versionId) {
    throw new Error('تعذر العثور على نسخة السؤال المعتمدة. اعتمد النسخة أولاً ثم أعد المحاولة.')
  }

  return detail.versionId
}
