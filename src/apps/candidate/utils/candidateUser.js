import { t } from '@/common/i18n/t.js'
import { getUserTypeLabel } from '@/features/identity/constants/identityLabels.js'

export function getCandidateDisplayName(user) {
  if (!user) return t('candidate.fallbackName')
  if (user.name && user.name !== '—') return user.name
  const joined = [user.firstName, user.lastName].filter(Boolean).join(' ').trim()
  return joined || user.email || t('candidate.fallbackName')
}

export function getCandidateInitials(user) {
  const name = getCandidateDisplayName(user)
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return 'م'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase()
}

export function getCandidateRoleLabel(user) {
  return getUserTypeLabel(user?.userType) || t('userType.examinee')
}
