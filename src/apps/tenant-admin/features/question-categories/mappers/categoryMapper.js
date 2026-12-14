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

function mapCategoryNode(item, depth = 0) {
  return {
    id: item?.id ?? null,
    name: item?.title ?? item?.name ?? '—',
    description: item?.description ?? '',
    categoryCode: item?.category_code ?? '',
    parentId: item?.parent_id ?? null,
    hierarchyLevel: item?.hierarchy_level ?? depth,
    depth,
    status: mapStatusFromApi(item?.is_active),
    isActive: item?.is_active !== false,
    questionCount: item?.question_count ?? 0,
    createdAt: formatDateTime(item?.created_at),
    children: Array.isArray(item?.children) ? item.children : [],
  }
}

export function flattenCategoryTree(nodes, depth = 0) {
  if (!Array.isArray(nodes)) return []

  const result = []

  for (const node of nodes) {
    const mapped = mapCategoryNode(node, depth)
    result.push(mapped)

    if (mapped.children.length > 0) {
      result.push(...flattenCategoryTree(mapped.children, depth + 1))
    }
  }

  return result
}

export function mapCategoryTreeFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return flattenCategoryTree(Array.isArray(items) ? items : [])
}

export function mapCategoryFromApi(payload) {
  return mapCategoryNode(payload?.data ?? payload)
}

export function mapCreateCategoryFormToApi(form) {
  const payload = {
    title: form.name.trim(),
  }

  if (form.description?.trim()) {
    payload.description = form.description.trim()
  }

  payload.parent_id = form.parentId || null

  return payload
}

export function mapMoveCategoryFormToApi(form) {
  return {
    parent_id: form.parentId || null,
  }
}

function getDescendantIds(categories, rootId) {
  const childrenByParent = new Map()

  for (const category of categories) {
    const parentId = category.parentId ?? null
    if (!childrenByParent.has(parentId)) {
      childrenByParent.set(parentId, [])
    }
    childrenByParent.get(parentId).push(category.id)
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

export function getParentOptions(categories, excludeId = null) {
  const excludeIds = new Set(
    excludeId ? [excludeId, ...getDescendantIds(categories, excludeId)] : [],
  )

  return categories
    .filter((category) => !excludeIds.has(category.id))
    .map((category) => ({
      id: category.id,
      name: `${'— '.repeat(category.depth)}${category.name}`,
      parentId: category.parentId,
      depth: category.depth,
    }))
}

export function buildCategoryStats(categories) {
  const active = categories.filter((category) => category.status === 'active').length
  const rootCount = categories.filter((category) => !category.parentId).length
  const totalQuestions = categories.reduce((sum, item) => sum + (item.questionCount ?? 0), 0)

  return [
    {
      key: 'total',
      label: 'إجمالي التصنيفات',
      value: String(categories.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'التصنيفات النشطة',
      value: String(active),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'active',
    },
    {
      key: 'root',
      label: 'التصنيفات الجذرية',
      value: String(rootCount),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'root',
    },
    {
      key: 'questions',
      label: 'الأسئلة المرتبطة',
      value: String(totalQuestions),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'questions',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
