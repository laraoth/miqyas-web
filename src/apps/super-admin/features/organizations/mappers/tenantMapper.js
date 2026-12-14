import { getOrganizationTypeLabel } from '../constants/organizationTypes.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

const AVATAR_PALETTES = [
  { bg: 'bg-[#EFF6FF]', border: 'border-[#DBEAFE]', text: 'text-[#2563EB]' },
  { bg: 'bg-[#FAF5FF]', border: 'border-[#F3E8FF]', text: 'text-[#9333EA]' },
  { bg: 'bg-[#FFF7ED]', border: 'border-[#FFEDD5]', text: 'text-[#EA580C]' },
  { bg: 'bg-[#ECFDF5]', border: 'border-[#D1FAE5]', text: 'text-[#059669]' },
  { bg: 'bg-[#F0FDFA]', border: 'border-[#CCFBF1]', text: 'text-[#0D9488]' },
]

const DEFAULT_FEATURE_FLAGS = {
  adaptive_exams: true,
  white_labeling: true,
  live_proctoring: true,
}

function hashString(value) {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index)
    hash |= 0
  }

  return Math.abs(hash)
}

export function getOrganizationInitials(name) {
  if (!name) return '—'

  const words = name.trim().split(/\s+/).filter(Boolean)

  if (words.length >= 2) {
    return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase()
  }

  return name.slice(0, 2).toUpperCase()
}

export function getOrganizationAvatar(id, name) {
  const palette = AVATAR_PALETTES[hashString(id || name || '') % AVATAR_PALETTES.length]
  return palette
}

export function extractDomainSlug(domain) {
  if (!domain) return ''
  return domain.replace(/\.localhost$/i, '').trim()
}

export function formatDomainSlug(slug) {
  const normalized = String(slug ?? '').trim().toLowerCase()
  if (!normalized) return ''
  return extractDomainSlug(normalized) || normalized
}

export function getPrimaryDomain(item) {
  if (typeof item?.domain === 'string' && item.domain.trim()) {
    return item.domain
  }

  const domains = item?.domains
  if (Array.isArray(domains) && domains.length > 0) {
    return domains[0]
  }

  return '—'
}

function mapTenantListItemFromApi(item) {
  const name = item?.organization_name ?? ''
  const id = item?.id ?? ''
  const domains = item?.domains ?? (item?.domain ? [item.domain] : [])
  const primaryDomain = getPrimaryDomain(item)

  return {
    id,
    name,
    email: item?.primary_contact_email ?? '—',
    subdomain: primaryDomain,
    subdomainSlug: extractDomainSlug(primaryDomain === '—' ? '' : primaryDomain),
    status: item?.status ?? 'pending',
    organizationTypeValue: item?.organization_type ?? 'enterprise',
    organizationType: getOrganizationTypeLabel(item?.organization_type),
    registeredAt: item?.created_at ?? '—',
    users: null,
    featureFlags: item?.feature_flags ?? {},
    domains,
    initials: getOrganizationInitials(name),
    avatar: getOrganizationAvatar(id, name),
  }
}

export function mapTenantListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapTenantListItemFromApi) : []
}

export function mapTenantDetailFromApi(payload) {
  const item = mapTenantListItemFromApi(payload?.data ?? payload)

  return {
    ...item,
    displayName: item.name,
    pageTitle: item.name,
    tradeName: item.name,
    legalName: item.name,
    email: item.email,
    phone: '—',
    website: item.subdomain === '—' ? '—' : item.subdomain,
    address: '—',
    commercialRegister: '—',
    createdAt: item.registeredAt,
    lastUpdate: '—',
    stats: [],
    activities: [],
    integrations: [],
  }
}

export function mapCreateFormToApi(form) {
  const payload = {
    organization_name: form.name.trim(),
    organization_type: form.type,
    primary_contact_email: form.email.trim(),
    domain: formatDomainSlug(form.subdomain),
    status: form.status,
    feature_flags: { ...DEFAULT_FEATURE_FLAGS },
  }

  if (form.phone?.trim()) {
    payload.primary_contact_phone = form.phone.trim()
  }

  return payload
}

export function mapUpdateFormToApi(form) {
  const payload = {
    organization_name: form.name.trim(),
    organization_type: form.type,
    primary_contact_email: form.email.trim(),
    status: form.status,
  }

  if (form.phone?.trim()) {
    payload.primary_contact_phone = form.phone.trim()
  }

  return payload
}

export function buildOrganizationStats(organizations) {
  const total = organizations.length
  const active = organizations.filter((org) => org.status === 'active').length
  const pending = organizations.filter((org) => org.status === 'pending').length
  const suspended = organizations.filter((org) => org.status === 'suspended').length

  const activePercent = total > 0 ? Math.round((active / total) * 100) : 0

  return [
    {
      key: 'total',
      label: 'إجمالي المنظمات',
      value: String(total),
      footer: {
        type: 'text',
        parts: [{ text: 'من قاعدة البيانات', muted: true }],
      },
      iconBg: 'bg-[rgba(10,25,47,0.05)]',
      blurColor: 'bg-[rgba(10,25,47,0.05)]',
      icon: 'building',
    },
    {
      key: 'active',
      label: 'المنظمات النشطة',
      value: String(active),
      footer: {
        type: 'text',
        parts: [
          { text: 'تمثل ', muted: true },
          { text: `${activePercent}%`, bold: true },
          { text: ' من الإجمالي', muted: true },
        ],
      },
      iconBg: 'bg-[rgba(16,185,129,0.1)]',
      blurColor: 'bg-[rgba(16,185,129,0.05)]',
      icon: 'check',
    },
    {
      key: 'pending',
      label: 'قيد الانتظار',
      value: String(pending),
      footer: {
        type: 'text',
        parts: [{ text: pending > 0 ? `${pending} منظمة بانتظار التفعيل` : 'لا يوجد طلبات معلقة', muted: true }],
      },
      iconBg: 'bg-[rgba(245,158,11,0.1)]',
      blurColor: 'bg-[rgba(245,158,11,0.05)]',
      icon: 'clock',
    },
    {
      key: 'suspended',
      label: 'المنظمات الموقوفة',
      value: String(suspended),
      footer: {
        type: 'text',
        parts: [{ text: 'تحتاج إلى مراجعة إدارية', muted: true }],
      },
      iconBg: 'bg-[rgba(239,68,68,0.1)]',
      blurColor: 'bg-[rgba(239,68,68,0.05)]',
      icon: 'ban',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
