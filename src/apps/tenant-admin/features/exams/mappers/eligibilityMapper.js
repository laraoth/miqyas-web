import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export const CONDITION_TYPE_OPTIONS = [
  { value: 'min_score', label: 'الحد الأدنى للدرجة' },
]

export const LOGICAL_OPERATOR_OPTIONS = [
  { value: 'AND', label: 'AND' },
  { value: 'OR', label: 'OR' },
]

export function getConditionTypeLabel(type) {
  return CONDITION_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type ?? '—'
}

function mapChainFromApi(item, examsById = {}) {
  const prerequisiteExamId = item?.prerequisite_exam_id ?? null
  const prerequisiteExam = prerequisiteExamId ? examsById[prerequisiteExamId] : null
  const minScore =
    item?.min_score_required == null || item?.min_score_required === ''
      ? null
      : Number(item.min_score_required)

  return {
    id: item?.chain_id ?? item?.id ?? null,
    examId: item?.exam_id ?? null,
    stepNumber: Number(item?.chain_step_number ?? 1),
    prerequisiteExamId,
    prerequisiteExamName: prerequisiteExam?.name ?? prerequisiteExamId ?? null,
    conditionType: item?.condition_type ?? '',
    conditionTypeLabel: getConditionTypeLabel(item?.condition_type),
    conditionData: item?.condition_data ?? null,
    logicalOperator: item?.logical_operator ?? 'AND',
    minScoreRequired: Number.isFinite(minScore) ? minScore : null,
    overrideAvailable: Boolean(item?.is_satisfied_override_available),
    chainMetadata: item?.chain_metadata ?? null,
    createdAt: item?.created_at ?? null,
    updatedAt: item?.updated_at ?? null,
  }
}

export function mapEligibilityChainListFromApi(payload, exams = []) {
  const examsById = Object.fromEntries(exams.map((exam) => [exam.id, exam]))
  const items = payload?.data ?? payload ?? []
  return (Array.isArray(items) ? items : [])
    .map((item) => mapChainFromApi(item, examsById))
    .filter((item) => item.id)
    .sort((a, b) => a.stepNumber - b.stepNumber)
}

export function mapEligibilityChainDetailFromApi(payload, exams = []) {
  const examsById = Object.fromEntries(exams.map((exam) => [exam.id, exam]))
  return mapChainFromApi(payload?.data ?? payload, examsById)
}

export function mapCreateEligibilityFormToApi(examId, form) {
  const payload = {
    exam_id: examId,
    chain_step_number: Number(form.stepNumber) || 1,
    condition_type: form.conditionType,
    logical_operator: form.logicalOperator || 'AND',
    is_satisfied_override_available: Boolean(form.overrideAvailable),
  }

  if (form.prerequisiteExamId) {
    payload.prerequisite_exam_id = form.prerequisiteExamId
  } else {
    payload.prerequisite_exam_id = null
  }

  if (form.minScoreRequired !== '' && form.minScoreRequired != null) {
    payload.min_score_required = Number(form.minScoreRequired)
  }

  return payload
}

export function mapUpdateEligibilityFormToApi(form) {
  const payload = {
    chain_step_number: Number(form.stepNumber) || 1,
    condition_type: form.conditionType,
    logical_operator: form.logicalOperator || 'AND',
    is_satisfied_override_available: Boolean(form.overrideAvailable),
  }

  payload.prerequisite_exam_id = form.prerequisiteExamId || null

  if (form.minScoreRequired !== '' && form.minScoreRequired != null) {
    payload.min_score_required = Number(form.minScoreRequired)
  } else {
    payload.min_score_required = null
  }

  return payload
}

export function getEmptyEligibilityForm(nextStepNumber = 1) {
  return {
    stepNumber: String(nextStepNumber),
    conditionType: 'min_score',
    logicalOperator: 'AND',
    minScoreRequired: '70',
    prerequisiteExamId: '',
    overrideAvailable: false,
  }
}

export function getEligibilityFormFromChain(chain) {
  if (!chain) return getEmptyEligibilityForm()

  return {
    stepNumber: String(chain.stepNumber ?? 1),
    conditionType: chain.conditionType || 'min_score',
    logicalOperator: chain.logicalOperator || 'AND',
    minScoreRequired:
      chain.minScoreRequired == null ? '' : String(chain.minScoreRequired),
    prerequisiteExamId: chain.prerequisiteExamId ?? '',
    overrideAvailable: Boolean(chain.overrideAvailable),
  }
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
