import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

function mapStatusFromApi(isActive) {
  return isActive === false ? 'inactive' : 'active'
}

function mapCompetencyNode(item, depth = 0) {
  return {
    id: item?.id ?? null,
    name: item?.name ?? '—',
    description: item?.description ?? '',
    parentId: item?.parent_id ?? null,
    hierarchyLevel: item?.hierarchy_level ?? depth,
    depth,
    status: mapStatusFromApi(item?.is_active),
    isActive: item?.is_active !== false,
    questionCount: item?.question_count ?? 0,
    examCount: item?.exam_count ?? 0,
    createdAt: formatDateTime(item?.created_at),
    children: Array.isArray(item?.children) ? item.children : [],
  }
}

export function flattenCompetencyTree(nodes, depth = 0) {
  if (!Array.isArray(nodes)) return []

  const result = []

  for (const node of nodes) {
    const mapped = mapCompetencyNode(node, depth)
    result.push(mapped)

    if (mapped.children.length > 0) {
      result.push(...flattenCompetencyTree(mapped.children, depth + 1))
    }
  }

  return result
}

export function mapCompetencyTreeFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return flattenCompetencyTree(Array.isArray(items) ? items : [])
}

export function mapCompetencyFromApi(payload) {
  return mapCompetencyNode(payload?.data ?? payload)
}

export function mapCreateCompetencyFormToApi(form) {
  const payload = {
    name: form.name.trim(),
  }

  if (form.description?.trim()) {
    payload.description = form.description.trim()
  }

  payload.parent_id = form.parentId || null

  return payload
}

export function mapMoveCompetencyFormToApi(form) {
  return {
    parent_id: form.parentId || null,
  }
}

function getDescendantIds(competencies, rootId) {
  const childrenByParent = new Map()

  for (const competency of competencies) {
    const parentId = competency.parentId ?? null
    if (!childrenByParent.has(parentId)) {
      childrenByParent.set(parentId, [])
    }
    childrenByParent.get(parentId).push(competency.id)
  }

  const result = []
  const queue = [...(childrenByParent.get(rootId) ?? [])]

  while (queue.length > 0) {
    const id = queue.shift()
    result.push(id)
    queue.push(...(childrenByParent.get(id) ?? []))
  }

  return result
}

export function getParentOptions(competencies, excludeId = null) {
  const excludeIds = new Set(
    excludeId ? [excludeId, ...getDescendantIds(competencies, excludeId)] : [],
  )

  return competencies
    .filter((competency) => !excludeIds.has(competency.id))
    .map((competency) => ({
      id: competency.id,
      name: `${'— '.repeat(competency.depth)}${competency.name}`,
      parentId: competency.parentId,
      depth: competency.depth,
    }))
}

export function buildCompetencyStats(competencies) {
  const active = competencies.filter((competency) => competency.status === 'active').length
  const totalQuestions = competencies.reduce((sum, item) => sum + (item.questionCount ?? 0), 0)
  const totalExams = competencies.reduce((sum, item) => sum + (item.examCount ?? 0), 0)

  return [
    {
      key: 'total',
      label: 'إجمالي الكفاءات',
      value: String(competencies.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'الكفاءات النشطة',
      value: String(active),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'active',
    },
    {
      key: 'questions',
      label: 'الأسئلة المرتبطة',
      value: String(totalQuestions),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'questions',
    },
    {
      key: 'exams',
      label: 'الاختبارات المرتبطة',
      value: String(totalExams),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'exams',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
