export const PUBLICATION_STATUS_OPTIONS = [
  { value: 'all', label: 'الكل' },
  { value: 'published', label: 'منشورة' },
  { value: 'unpublished', label: 'غير منشورة' },
]

export const PUBLICATION_STATUS_LABELS = {
  published: 'منشورة',
  unpublished: 'غير منشورة',
  ready_to_publish: 'جاهزة للنشر',
  pending_grading: 'بانتظار التصحيح',
  pending_calculation: 'قيد الحساب',
}

export function getPublicationStatusLabel(status) {
  return PUBLICATION_STATUS_LABELS[status] ?? PUBLICATION_STATUS_LABELS.unpublished
}

export function toFilterPublicationStatus(status) {
  return status === 'published' ? 'published' : 'unpublished'
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function formatScore(score) {
  if (score === null || score === undefined) return '—'
  return `${score}%`
}

export function findLastPublishedDate(results) {
  const published = results.filter(
    (item) => item.publicationStatus === 'published' && item.publishedAt,
  )
  const today = getTodayLabel()
  const publishedToday = published.find((item) => item.publishedAt === today)

  return publishedToday?.publishedAt ?? published[0]?.publishedAt ?? '—'
}

export function computeResultsStats(results) {
  const total = results.length
  const published = results.filter((item) => item.publicationStatus === 'published').length
  const unpublished = total - published

  return [
    {
      key: 'total',
      label: 'إجمالي الجلسات',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'published',
      label: 'النتائج المنشورة',
      value: String(published),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'published',
    },
    {
      key: 'unpublished',
      label: 'النتائج غير المنشورة',
      value: String(unpublished),
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'unpublished',
    },
    {
      key: 'lastPublish',
      label: 'آخر عملية نشر',
      value: findLastPublishedDate(results),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'lastPublish',
    },
  ]
}

export function resultMatchesFilters(result, searchQuery, statusFilter) {
  const query = searchQuery.trim().toLowerCase()
  const filterStatus = toFilterPublicationStatus(result.publicationStatus)

  const matchesSearch =
    !query ||
    result.examName?.toLowerCase().includes(query) ||
    result.candidateName?.toLowerCase().includes(query) ||
    result.sessionNumber?.toLowerCase().includes(query) ||
    result.id?.toLowerCase().includes(query)

  const matchesStatus = statusFilter === 'all' || filterStatus === statusFilter

  return matchesSearch && matchesStatus
}
