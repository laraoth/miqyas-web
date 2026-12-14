export function mapSectionFromApi(item) {
  return {
    id: item?.section_id ?? item?.id ?? null,
    examId: item?.exam_id ?? null,
    name: item?.section_name ?? '—',
    code: item?.section_code ?? '',
    sequence: item?.section_sequence ?? 0,
    questionsInSection: item?.questions_in_section ?? 0,
    timeLimitMinutes: item?.time_limit_minutes ?? null,
  }
}

export function mapSectionListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapSectionFromApi) : []
}

export function mapSectionFormToApi(form) {
  const payload = {
    section_name: form.name.trim(),
    section_sequence: Number(form.sequence) || 1,
    questions_in_section: Number(form.questionsInSection) || 1,
  }

  if (form.code?.trim()) {
    payload.section_code = form.code.trim()
  }

  if (form.timeLimitMinutes !== '' && form.timeLimitMinutes != null) {
    payload.time_limit_minutes = Number(form.timeLimitMinutes)
  }

  return payload
}

export function mapBlueprintFromApi(item) {
  return {
    id: item?.blueprint_id ?? item?.id ?? null,
    examId: item?.exam_id ?? null,
    sectionId: item?.section_id ?? null,
    competencyId: item?.competency_id ?? null,
    minQuestionsCount: item?.min_questions_count ?? 0,
    maxQuestionsCount: item?.max_questions_count ?? 0,
    minWeightPercentage: Number(item?.min_weight_percentage ?? 0),
    maxWeightPercentage: Number(item?.max_weight_percentage ?? 0),
    targetDifficulty:
      item?.target_difficulty == null ? null : Number(item.target_difficulty),
    minDiscrimination:
      item?.min_discrimination == null ? null : Number(item.min_discrimination),
  }
}

export function mapBlueprintListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapBlueprintFromApi) : []
}

export function mapBlueprintFormToApi(form) {
  const payload = {
    section_id: form.sectionId,
    competency_id: form.competencyId,
    min_questions_count: Number(form.minQuestionsCount) || 1,
    max_questions_count: Number(form.maxQuestionsCount) || 1,
    min_weight_percentage: Number(form.minWeightPercentage) || 100,
    max_weight_percentage: Number(form.maxWeightPercentage) || 100,
  }

  if (form.targetDifficulty !== '' && form.targetDifficulty != null) {
    payload.target_difficulty = Number(form.targetDifficulty)
  }

  if (form.minDiscrimination !== '' && form.minDiscrimination != null) {
    payload.min_discrimination = Number(form.minDiscrimination)
  } else {
    payload.min_discrimination = 0
  }

  return payload
}
