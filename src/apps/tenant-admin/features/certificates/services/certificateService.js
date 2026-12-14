import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get, post } from '@/common/services/apiClient.js'
import { listExamSessions } from '@/apps/tenant-admin/features/test-sessions/services/examSessionAdminService.js'
import {
  getSessionResult,
  publishSessionResult,
} from '@/apps/evaluator/features/result-publication/services/resultPublicationService.js'
import {
  mapCertificateFromApi,
  mapCertificateListFromApi,
  mapVerifyResultFromApi,
} from '../mappers/certificateMapper.js'

export async function listCertificates({ page = 1, perPage = 50 } = {}) {
  const response = await get(ENDPOINTS.TENANT.CERTIFICATES.LIST, {
    params: { page, per_page: perPage },
  })
  return mapCertificateListFromApi(response.data)
}

export async function getCertificate(certificateId) {
  const response = await get(ENDPOINTS.TENANT.CERTIFICATES.DETAIL(certificateId))
  return mapCertificateFromApi(response.data?.data ?? response.data)
}

async function rethrowBlobError(error) {
  const data = error?.response?.data
  if (data instanceof Blob) {
    try {
      const parsed = JSON.parse(await data.text())
      error.response.data = parsed
    } catch {
      // Keep the original blob error.
    }
  }
  throw error
}

function triggerBlobDownload(blob, filename) {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

export async function downloadSessionCertificate(sessionId) {
  const id = String(sessionId || '').trim()
  if (!id) {
    throw new Error('معرّف الجلسة غير موجود.')
  }

  try {
    const response = await get(ENDPOINTS.TENANT.CERTIFICATES.BY_SESSION(id), {
      responseType: 'blob',
    })
    const blob =
      response.data instanceof Blob
        ? response.data
        : new Blob([response.data], { type: 'application/pdf' })

    if (blob.type.includes('json') || blob.type.includes('application/problem')) {
      const parsed = JSON.parse(await blob.text())
      const error = new Error(
        parsed?.error?.message ||
          parsed?.message ||
          'تعذر تحميل الشهادة. تظهر بعد نتيجة ناجحة وإصدار الشهادة.',
      )
      error.response = { status: 404, data: parsed }
      throw error
    }

    triggerBlobDownload(blob, `certificate-${id.slice(0, 8)}.pdf`)
  } catch (error) {
    await rethrowBlobError(error)
  }
}

export async function getSessionCertificate(sessionId) {
  await downloadSessionCertificate(sessionId)
  return null
}

export async function verifyCertificate(certificateCode) {
  const response = await get(ENDPOINTS.TENANT.CERTIFICATES.VERIFY(certificateCode))
  return mapVerifyResultFromApi(response.data)
}

export async function regenerateCertificate(certificateId) {
  const response = await post(ENDPOINTS.TENANT.CERTIFICATES.REGENERATE(certificateId))
  return mapCertificateFromApi(response.data?.data ?? response.data)
}

export async function revokeCertificate(certificateId, reason) {
  const response = await post(ENDPOINTS.TENANT.CERTIFICATES.REVOKE(certificateId), {
    reason: String(reason || '').trim(),
  })
  return mapCertificateFromApi(response.data?.data ?? response.data)
}

export async function attachCertificateSessions(certificates) {
  const items = Array.isArray(certificates) ? certificates : []
  if (items.length === 0) return items

  try {
    const sessions = await listExamSessions({ status: 'completed', perPage: 50 })
    const loads = await Promise.allSettled(
      (sessions.items || []).map((session) =>
        getSessionResult(session.id, { sessionId: session.id }),
      ),
    )

    const byResultId = {}
    const byExamCandidate = {}
    loads.forEach((result) => {
      if (result.status !== 'fulfilled' || !result.value) return
      const row = result.value
      if (row.resultId) byResultId[row.resultId] = row.id
      if (row.examId && row.candidateId) {
        byExamCandidate[`${row.examId}:${row.candidateId}`] = row.id
      }
    })

    return items.map((item) => ({
      ...item,
      sessionId:
        item.sessionId ||
        byResultId[item.resultId] ||
        byExamCandidate[`${item.examId}:${item.candidateId}`] ||
        null,
    }))
  } catch {
    return items
  }
}

export async function issueMissingCertificates(existingCertificates = []) {
  const existing = Array.isArray(existingCertificates) ? existingCertificates : []
  const knownResultIds = new Set(existing.map((item) => item.resultId).filter(Boolean))
  const knownPairs = new Set(
    existing
      .filter((item) => item.examId && item.candidateId)
      .map((item) => `${item.examId}:${item.candidateId}`),
  )

  const sessions = await listExamSessions({ status: 'completed', perPage: 50 })
  let issued = 0
  const errors = []

  for (const session of sessions.items || []) {
    const result = await getSessionResult(session.id, { sessionId: session.id }).catch(() => null)
    if (!result?.isPassing || result.publicationStatus !== 'published') continue
    if (result.resultId && knownResultIds.has(result.resultId)) continue
    if (result.examId && result.candidateId && knownPairs.has(`${result.examId}:${result.candidateId}`)) {
      continue
    }

    try {
      await publishSessionResult(session.id)
      issued += 1
    } catch (error) {
      errors.push(error)
    }
  }

  if (issued === 0 && errors.length > 0) {
    throw errors[0]
  }

  return issued
}

export async function ensureSessionCertificate(sessionId) {
  const id = String(sessionId || '').trim()
  if (!id) {
    throw new Error('معرّف الجلسة غير موجود.')
  }

  try {
    await downloadSessionCertificate(id)
    return
  } catch (error) {
    const status = error?.response?.status
    if (status !== 404) throw error
  }

  await publishSessionResult(id)
  await downloadSessionCertificate(id)
}
