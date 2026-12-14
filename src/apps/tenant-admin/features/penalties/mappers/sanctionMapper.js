import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'
import {
  getPenaltyTypeLabel,
  getViolationTypeLabel,
} from '../constants/penaltiesData.js'

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب العقوبة.') {
  return resolveApiErrorMessage(error, fallback)
}

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

function unwrapList(payload) {
  const raw = payload?.data ?? payload ?? []
  if (Array.isArray(raw)) return raw
  if (Array.isArray(raw?.sanctions)) return raw.sanctions
  if (Array.isArray(raw?.data)) return raw.data
  return []
}

function mapStatus(value, item = {}) {
  const raw = String(value ?? '').toLowerCase()
  if (raw === 'voided' || raw === 'void' || item.voided_at || item.revoked_at) return 'voided'
  if (raw === 'applied' || raw === 'active' || raw === 'issued' || !raw) return 'applied'
  return raw
}

export function getSanctionStatusLabel(status) {
  if (status === 'voided') return 'ملغاة'
  return 'مطبّقة'
}

export function mapSanctionFromApi(item, context = {}) {
  if (!item) return null

  const violationType =
    item.violation_type ?? item.event_type ?? item.proctor_event_type ?? item.reason_code ?? ''
  const penaltyType = item.penalty_type ?? item.sanction_type ?? item.action_type ?? ''
  const points = Number(item.points_deducted ?? item.points ?? item.point_value ?? 0)
  const sessionId = item.session_id ?? item.exam_session_id ?? context.sessionId ?? null
  const candidateId = item.candidate_id ?? item.candidate_user_id ?? context.candidateId ?? null

  return {
    id: item.sanction_id ?? item.id ?? null,
    sessionId,
    sessionNumber: sessionId ? String(sessionId).slice(0, 8) : '—',
    ruleId: item.penalty_rule_id ?? item.rule_id ?? null,
    ruleName: item.rule_name ?? item.penalty_rule_name ?? context.ruleName ?? '—',
    candidateId,
    candidateName:
      context.candidateName ??
      item.candidate_name ??
      (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح'),
    violationType,
    violationLabel: getViolationTypeLabel(violationType) || violationType || '—',
    penaltyType,
    penaltyLabel: getPenaltyTypeLabel(penaltyType) || penaltyType || '—',
    points: Number.isFinite(points) ? points : 0,
    status: mapStatus(item.status ?? item.sanction_status, item),
    appliedAt: formatDateTime(item.applied_at ?? item.created_at ?? item.issued_at),
    voidedAt: formatDateTime(item.voided_at ?? item.revoked_at),
    voidReason: item.void_reason ?? item.voided_reason ?? item.reason ?? '',
    raw: item,
  }
}

export function mapSanctionListFromApi(payload, context = {}) {
  return unwrapList(payload)
    .map((item) => mapSanctionFromApi(item, context))
    .filter((item) => item?.id)
}
