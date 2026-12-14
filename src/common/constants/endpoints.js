import { getApiBaseUrl, getCentralApiBaseUrl } from '../config/apiEnv.js'

/**
 * Central registry for all API endpoint paths.
 * Never hardcode URLs outside this file.
 */

export const API_BASE_URL = getApiBaseUrl()
export const CENTRAL_API_BASE_URL = getCentralApiBaseUrl()

export const ENDPOINTS = {
  CENTRAL: {
    PING: '/api/ping',
    AUTH: {
      LOGIN: '/api/v1/admin/auth/login',
    },
    TENANTS: {
      LIST: '/api/v1/admin/tenants',
      CREATE: '/api/v1/admin/tenants',
      DETAIL: (tenantId) => `/api/v1/admin/tenants/${tenantId}`,
      UPDATE: (tenantId) => `/api/v1/admin/tenants/${tenantId}`,
      SUSPEND: (tenantId) => `/api/v1/admin/tenants/${tenantId}/suspend`,
      REACTIVATE: (tenantId) => `/api/v1/admin/tenants/${tenantId}/reactivate`,
    },
  },

  TENANT: {
    AUTH: {
      LOGIN: '/api/v1/auth/login',
      LOGOUT: '/api/v1/auth/logout',
      REFRESH: '/api/v1/auth/refresh',
      MFA_VERIFY: '/api/v1/auth/mfa/verify',
      PASSWORD_FORGOT: '/api/v1/auth/password/forgot',
      PASSWORD_RESET: '/api/v1/auth/password/reset',
      ACCEPT_INVITE: '/api/v1/auth/accept-invite',
    },
    IDENTITY: {
      PROFILE: '/api/v1/identity/profile',
      PERMISSIONS: '/api/v1/identity/permissions',
      SESSIONS: '/api/v1/identity/sessions',
      SESSION: (sessionId) => `/api/v1/identity/sessions/${sessionId}`,
      SESSIONS_ALL: '/api/v1/identity/sessions/all',
    },
    SYSTEM: {
      STATUS: '/api/v1/system/status',
    },
    USERS: {
      LIST: '/api/v1/users',
      CREATE: '/api/v1/users',
      INVITE: '/api/v1/users/invite',
      DETAIL: (userId) => `/api/v1/users/${userId}`,
      UPDATE: (userId) => `/api/v1/users/${userId}`,
      RESET_PASSWORD: (userId) => `/api/v1/users/${userId}/reset-password`,
      DEACTIVATE: (userId) => `/api/v1/users/${userId}/deactivate`,
    },
    ROLES: {
      LIST: '/api/v1/roles',
      CREATE: '/api/v1/roles',
      UPDATE: (roleId) => `/api/v1/roles/${roleId}`,
      DELETE: (roleId) => `/api/v1/roles/${roleId}`,
      ASSIGN: (roleId, userId) => `/api/v1/roles/${roleId}/users/${userId}`,
      UNASSIGN: (roleId, userId) => `/api/v1/roles/${roleId}/users/${userId}`,
    },
    SECURITY: {
      POLICIES: '/api/v1/security/policies',
    },
    COHORTS: {
      LIST: '/api/v1/cohorts',
      CREATE: '/api/v1/cohorts',
      DETAIL: (cohortId) => `/api/v1/cohorts/${cohortId}`,
      UPDATE: (cohortId) => `/api/v1/cohorts/${cohortId}`,
      DELETE: (cohortId) => `/api/v1/cohorts/${cohortId}`,
      MEMBERS: (cohortId) => `/api/v1/cohorts/${cohortId}/members`,
      MEMBER: (cohortId, userId) =>
        `/api/v1/cohorts/${cohortId}/members/${userId}`,
    },
    CATEGORIES: {
      TREE: '/api/v1/categories/tree',
      CREATE: '/api/v1/categories',
      MOVE: (id) => `/api/v1/categories/${id}/move`,
      DELETE: (id) => `/api/v1/categories/${id}`,
    },
    QUESTIONS: {
      LIST: '/api/v1/questions',
      CREATE: '/api/v1/questions',
      DETAIL: (id) => `/api/v1/questions/${id}`,
      UPDATE: (id) => `/api/v1/questions/${id}`,
      DELETE: (id) => `/api/v1/questions/${id}`,
      BULK_IMPORT: '/api/v1/questions/bulk-import',
      COMPETENCIES: (questionId) => `/api/v1/questions/${questionId}/competencies`,
    },
    QUESTION_VERSIONS: {
      APPROVE: (versionId) => `/api/v1/question-versions/${versionId}/approve`,
      PSYCHOMETRICS: (versionId) =>
        `/api/v1/question-versions/${versionId}/psychometrics`,
    },
    COMPETENCIES: {
      TREE: '/api/v1/competencies/tree',
      CREATE: '/api/v1/competencies',
      MOVE: (id) => `/api/v1/competencies/${id}/move`,
      DELETE: (id) => `/api/v1/competencies/${id}`,
    },
    EXAMS: {
      LIST: '/api/v1/exams',
      CREATE: '/api/v1/exams',
      DETAIL: (examId) => `/api/v1/exams/${examId}`,
      UPDATE: (examId) => `/api/v1/exams/${examId}`,
      DELETE: (examId) => `/api/v1/exams/${examId}`,
      PUBLISH: (examId) => `/api/v1/exams/${examId}/publish`,
      ARCHIVE: (examId) => `/api/v1/exams/${examId}/archive`,
      SECTIONS: (examId) => `/api/v1/exams/${examId}/sections`,
      BLUEPRINTS: (examId) => `/api/v1/exams/${examId}/blueprints`,
      RESULTS_EXPORT: (examId) => `/api/v1/exams/${examId}/results/export`,
      ENROLLMENTS: (examId) => `/api/v1/exams/${examId}/enrollments`,
      ENROLLMENT: (examId, enrollmentId) =>
        `/api/v1/exams/${examId}/enrollments/${enrollmentId}`,
    },
    ELIGIBILITY_CHAINS: {
      LIST: '/api/v1/eligibility-chains',
      CREATE: '/api/v1/eligibility-chains',
      DETAIL: (chainId) => `/api/v1/eligibility-chains/${chainId}`,
      UPDATE: (chainId) => `/api/v1/eligibility-chains/${chainId}`,
      DELETE: (chainId) => `/api/v1/eligibility-chains/${chainId}`,
    },
    EXAM_SESSIONS: {
      LIST: '/api/v1/exam-sessions',
      START: '/api/v1/exam-sessions',
      DETAIL: (sessionId) => `/api/v1/exam-sessions/${sessionId}`,
      CURRENT_QUESTION: (sessionId) =>
        `/api/v1/exam-sessions/${sessionId}/current-question`,
      RESPONSES: (sessionId) => `/api/v1/exam-sessions/${sessionId}/responses`,
      SUSPEND: (sessionId) => `/api/v1/exam-sessions/${sessionId}/suspend`,
      RESUME: (sessionId) => `/api/v1/exam-sessions/${sessionId}/resume`,
      COMPLETE: (sessionId) => `/api/v1/exam-sessions/${sessionId}/complete`,
      HEARTBEAT: (sessionId) => `/api/v1/exam-sessions/${sessionId}/heartbeat`,
      TERMINATE: (sessionId) => `/api/v1/exam-sessions/${sessionId}/terminate`,
      PROCTOR_EVENTS: (sessionId) =>
        `/api/v1/exam-sessions/${sessionId}/proctor-events`,
      SANCTIONS: (sessionId) => `/api/v1/exam-sessions/${sessionId}/sanctions`,
      PENDING_EVALUATIONS: (sessionId) =>
        `/api/v1/exam-sessions/${sessionId}/pending-evaluations`,
      RESULT: (sessionId) => `/api/v1/exam-sessions/${sessionId}/result`,
      RESULT_PUBLISH: (sessionId) =>
        `/api/v1/exam-sessions/${sessionId}/result/publish`,
      RESULT_PUBLICATION_STATUS: (sessionId) =>
        `/api/v1/exam-sessions/${sessionId}/result/publication-status`,
    },
    ANSWER_EVALUATIONS: {
      SCORE: (evaluationId) =>
        `/api/v1/answer-evaluations/${evaluationId}/score`,
    },
    PENALTY_RULES: {
      LIST: '/api/v1/penalty-rules',
      CREATE: '/api/v1/penalty-rules',
      DETAIL: (ruleId) => `/api/v1/penalty-rules/${ruleId}`,
      UPDATE: (ruleId) => `/api/v1/penalty-rules/${ruleId}`,
      DELETE: (ruleId) => `/api/v1/penalty-rules/${ruleId}`,
      ACTIVATE: (ruleId) => `/api/v1/penalty-rules/${ruleId}/activate`,
      DEACTIVATE: (ruleId) => `/api/v1/penalty-rules/${ruleId}/deactivate`,
    },
    SANCTIONS: {
      VOID: (sanctionId) => `/api/v1/sanctions/${sanctionId}/void`,
    },
    WORKFLOWS: {
      LIST: '/api/v1/workflows',
      CREATE: '/api/v1/workflows',
      DETAIL: (workflowId) => `/api/v1/workflows/${workflowId}`,
      APPROVE: (workflowId) => `/api/v1/workflows/${workflowId}/approve`,
      REJECT: (workflowId) => `/api/v1/workflows/${workflowId}/reject`,
    },
    ANALYTICS: {
      DASHBOARD: '/api/v1/analytics/dashboard',
    },
    CERTIFICATES: {
      LIST: '/api/v1/certificates',
      DETAIL: (certificateId) => `/api/v1/certificates/${certificateId}`,
      REGENERATE: (certificateId) => `/api/v1/certificates/${certificateId}/regenerate`,
      REVOKE: (certificateId) => `/api/v1/certificates/${certificateId}/revoke`,
      VERIFY: (certificateCode) => `/api/v1/certificates/verify/${certificateCode}`,
      BY_SESSION: (sessionId) => `/api/v1/exam-sessions/${sessionId}/certificate`,
    },
  },
}
