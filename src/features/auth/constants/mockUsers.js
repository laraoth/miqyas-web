import { AUTH_TYPES } from './authTypes.js'

/**
 * Temporary mock accounts for UI development.
 * Replace mock auth with the real API via VITE_MOCK_AUTH=false.
 */
export const MOCK_USERS = [
  {
    email: 'superadmin@test.com',
    password: '123456',
    user: {
      id: 'mock-super-admin',
      name: 'مدير النظام',
      email: 'superadmin@test.com',
      role: AUTH_TYPES.SUPER_ADMIN,
    },
    token: 'mock-token-super-admin',
    permissions: ['*'],
  },
  {
    email: 'tenantadmin@test.com',
    password: '123456',
    user: {
      id: 'mock-tenant-admin',
      name: 'أحمد محمود',
      email: 'tenantadmin@test.com',
      role: AUTH_TYPES.TENANT_ADMIN,
      organizationName: 'بنك الرياض',
    },
    token: 'mock-token-tenant-admin',
    permissions: ['tenant.*'],
  },
  {
    email: 'evaluator@test.com',
    password: '123456',
    user: {
      id: 'mock-evaluator',
      name: 'سارة العلي',
      email: 'evaluator@test.com',
      role: AUTH_TYPES.EVALUATOR,
    },
    token: 'mock-token-evaluator',
    permissions: ['evaluator.*'],
  },
  {
    email: 'proctor@test.com',
    password: '123456',
    user: {
      id: 'mock-proctor',
      name: 'ليان المراقب',
      email: 'proctor@test.com',
      role: AUTH_TYPES.PROCTOR,
      userType: 'proctor',
      userTypeLabel: 'مراقب',
    },
    token: 'mock-token-proctor',
    permissions: ['proctoring.view', 'exam_sessions.view'],
  },
  {
    email: 'candidate@test.com',
    password: '123456',
    user: {
      id: 'mock-candidate',
      name: 'جاسم سيمونز',
      email: 'candidate@test.com',
      role: AUTH_TYPES.EXAMINEE,
      scope: 'tenant',
      roles: ['Candidate'],
    },
    token: 'mock-token-candidate',
    permissions: ['exams.view', 'exam_sessions.start'],
  },
]

export function isMockAuthEnabled() {
  return import.meta.env.VITE_MOCK_AUTH === 'true'
}
