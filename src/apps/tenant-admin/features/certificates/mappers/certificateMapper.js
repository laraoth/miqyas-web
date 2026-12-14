import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب الشهادة.') {
  return resolveApiErrorMessage(error, fallback)
}

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

export function getCertificateStatusLabel(status) {
  const labels = {
    valid: 'صالحة',
    revoked: 'ملغاة',
    expired: 'منتهية',
    pending: 'معلّقة',
  }
  return labels[String(status ?? '').toLowerCase()] ?? status ?? '—'
}

export function mapCertificateFromApi(item, context = {}) {
  if (!item) return null

  const candidateId = item.candidate_user_id ?? item.candidate_id ?? null
  const examId = item.exam_id ?? null
  const metadata = item.certificate_metadata ?? {}
  const status = String(item.verification_status ?? 'valid').toLowerCase()

  return {
    id: item.certificate_id ?? item.id ?? null,
    code: item.certificate_code ?? '',
    candidateId,
    candidateName:
      context.candidateName ??
      item.candidate_name ??
      (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح'),
    examId,
    sessionId: item.exam_session_id ?? item.session_id ?? null,
    examName:
      context.examName ??
      item.exam_name ??
      (examId ? `امتحان ${String(examId).slice(0, 8)}` : '—'),
    resultId: item.assessment_result_id ?? null,
    qrCodeData: item.qr_code_data ?? '',
    issuedAt: formatDateTime(item.issued_at),
    issuedAtRaw: item.issued_at ?? null,
    expiresAt: formatDateTime(item.expires_at),
    status,
    statusLabel: getCertificateStatusLabel(status),
    revokedAt: formatDateTime(metadata.revoked_at),
    revokedReason: metadata.revoked_reason ?? '',
    revokedByUserId: metadata.revoked_by_user_id ?? null,
    raw: item,
  }
}

export function mapCertificateListFromApi(payload, contextById = {}) {
  const items = payload?.data ?? payload ?? []
  const list = Array.isArray(items) ? items : []
  const meta = payload?.meta ?? {}

  return {
    items: list
      .map((item) => {
        const mapped = mapCertificateFromApi(item)
        if (!mapped) return null
        const extra = contextById[mapped.id] ?? {}
        return { ...mapped, ...extra }
      })
      .filter(Boolean),
    meta: {
      page: meta.current_page ?? 1,
      perPage: meta.per_page ?? list.length,
      total: meta.total ?? list.length,
    },
  }
}

export function mapVerifyResultFromApi(payload) {
  const raw = payload?.data ?? payload ?? {}
  return {
    valid: Boolean(raw.valid),
    code: raw.certificate_code ?? '',
    issuedAt: formatDateTime(raw.issued_at),
    raw,
  }
}
