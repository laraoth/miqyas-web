import { t } from '@/common/i18n/t.js'

export const ACCOUNT_TAB_KEYS = ['profile', 'appearance', 'permissions', 'sessions']
export const CENTRAL_ACCOUNT_TAB_KEYS = ['profile', 'appearance']

export const USER_TYPE_LABELS = {
  tenant_admin: 'userType.tenant_admin',
  evaluator: 'userType.evaluator',
  technical_evaluator: 'userType.technical_evaluator',
  proctor: 'userType.proctor',
  live_proctor: 'userType.live_proctor',
  examinee: 'userType.examinee',
  candidate: 'userType.candidate',
  testuser: 'userType.testuser',
  super_admin: 'userType.super_admin',
}

export const PERMISSION_GROUP_KEYS = [
  'users',
  'roles',
  'cohorts',
  'exams',
  'exam_sessions',
  'questions',
  'grading',
  'security_policies',
  'categories',
  'competencies',
  'workflows',
  'eligibility',
  'proctoring',
  'penalties',
]

export function getAccountTabs(tabKeys = ACCOUNT_TAB_KEYS) {
  return tabKeys.map((key) => ({
    key,
    label: t(`account.tab.${key}`),
  }))
}

export function getUserTypeLabel(userType) {
  if (!userType) return t('common.dash')
  const key = String(userType).toLowerCase().replace(/\s+/g, '_')
  const translationKey = USER_TYPE_LABELS[key] ?? `userType.${key}`
  const label = t(translationKey)
  return label === translationKey ? userType : label
}

export function getPermissionGroupLabel(groupKey) {
  const translationKey = `permission.${groupKey}`
  const label = t(translationKey)
  return label === translationKey ? groupKey : label
}

export function getStatusLabel(status) {
  if (!status) return t('common.dash')
  const translationKey = `status.${String(status).toLowerCase()}`
  const label = t(translationKey)
  return label === translationKey ? status : label
}
