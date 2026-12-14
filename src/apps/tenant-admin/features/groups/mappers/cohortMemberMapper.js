import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export const MEMBERSHIP_ROLE_OPTIONS = [
  { value: 'member', label: 'عضو' },
  { value: 'leader', label: 'قائد' },
]

function formatMemberDate(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function mapCohortMemberFromApi(item) {
  return {
    id: item?.id ?? null,
    cohortId: item?.cohort_id ?? null,
    userId: item?.user_id ?? null,
    membershipRole: item?.membership_role ?? 'member',
    addedAt: formatMemberDate(item?.added_at),
    removedAt: item?.removed_at ?? null,
    isActiveMember: item?.is_active_member !== false,
  }
}

export function mapCohortMemberListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items)
    ? items.filter((item) => item?.is_active_member !== false).map(mapCohortMemberFromApi)
    : []
}

export function mapAddMemberToApi(userId, membershipRole = 'member') {
  return {
    user_id: userId,
    membership_role: membershipRole,
  }
}

export function enrichMembersWithUsers(members, users) {
  const usersById = Object.fromEntries(users.map((user) => [user.id, user]))

  return members.map((member) => {
    const user = usersById[member.userId]

    return {
      ...member,
      name: user?.name ?? member.userId,
      email: user?.email ?? '—',
    }
  })
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
