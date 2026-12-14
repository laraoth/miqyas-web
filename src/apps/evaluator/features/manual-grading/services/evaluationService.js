import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, patch } from '@/common/services/apiClient.js'
import { mapPool } from '@/common/utils/asyncPool.js'
import { getQuestion } from '@/apps/tenant-admin/features/questions/services/questionService.js'
import {
  mapPendingEvaluationListFromApi,
  mapScoreFormToApi,
} from '../mappers/evaluationMapper.js'

export async function listPendingEvaluations(sessionId, context = {}) {
  try {
    const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.PENDING_EVALUATIONS(sessionId))
    return mapPendingEvaluationListFromApi(response.data, {
      ...context,
      sessionId,
    })
  } catch (error) {
    const status = error?.response?.status
    if (status === 404 || status === 403) return []
    throw error
  }
}

export async function enrichPendingEvaluations(evaluations) {
  const items = Array.isArray(evaluations) ? evaluations : []
  const questionIds = [...new Set(items.map((item) => item.questionId).filter(Boolean))]

  if (questionIds.length === 0) return items

  const questionLoads = await mapPool(
    questionIds,
    (questionId) => getQuestion(questionId),
    3,
  )
  const questionsById = {}

  questionIds.forEach((questionId, index) => {
    const result = questionLoads[index]
    if (result.status === 'fulfilled' && result.value) {
      questionsById[questionId] = result.value
    }
  })

  return items.map((item) => {
    const question = questionsById[item.questionId]
    if (!question) return item

    const acceptedAnswers = question.shortAnswer?.acceptedAnswers?.filter(Boolean) ?? []

    return {
      ...item,
      questionText:
        item.questionText && item.questionText !== '—'
          ? item.questionText
          : question.questionText || question.title || item.questionText,
      questionType: item.questionType || question.type || null,
      acceptedAnswers,
    }
  })
}

export async function getExamSessionSummary(sessionId) {
  const response = await get(ENDPOINTS.TENANT.EXAM_SESSIONS.DETAIL(sessionId))
  const raw = response.data?.data ?? response.data ?? {}
  return {
    id: raw.session_id ?? raw.id ?? sessionId,
    examId: raw.exam_id ?? null,
    candidateId: raw.candidate_id ?? raw.user_id ?? null,
    state: raw.state ?? null,
    raw,
  }
}

export async function scoreEvaluation(evaluationId, form, evaluation = {}) {
  const response = await patch(
    ENDPOINTS.TENANT.ANSWER_EVALUATIONS.SCORE(evaluationId),
    mapScoreFormToApi(form, evaluation),
  )
  return response.data?.data ?? response.data
}
