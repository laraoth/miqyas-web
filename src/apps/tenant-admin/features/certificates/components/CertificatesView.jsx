import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  TextAreaField,
  dangerButtonClassName,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../users/components/modals/modalShared.jsx'
import { useCertificates } from '../hooks/useCertificates.js'
import { getCertificateStatusLabel } from '../mappers/certificateMapper.js'

const STATUS_STYLES = {
  valid: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  revoked: 'border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]',
  expired: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
}

export default function CertificatesView({ className, canManage = true }) {
  const {
    certificates,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    verifyResult,
    verifyCertificate,
    downloadCertificate,
    regenerateCertificate,
    revokeCertificate,
    refetch,
  } = useCertificates()

  const [verifyCode, setVerifyCode] = useState('')
  const [details, setDetails] = useState(null)
  const [revoking, setRevoking] = useState(null)
  const [revokeReason, setRevokeReason] = useState('')
  const [regenerating, setRegenerating] = useState(null)

  const handleVerify = async (event) => {
    event.preventDefault()
    if (!verifyCode.trim()) return
    try {
      await verifyCertificate(verifyCode.trim())
    } catch {
      // hook error
    }
  }

  const handleRevoke = async () => {
    if (!revoking || !revokeReason.trim()) return
    try {
      const updated = await revokeCertificate(revoking.id, revokeReason.trim())
      setRevoking(null)
      setRevokeReason('')
      setDetails(updated)
    } catch {
      // hook error
    }
  }

  const handleRegenerate = async () => {
    if (!regenerating) return
    try {
      const created = await regenerateCertificate(regenerating.id)
      setRegenerating(null)
      setDetails(created)
    } catch {
      // hook error
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-[#0A192F]">الشهادات</h1>
          <p className="text-[13px] text-[#64748B]">
            تظهر الشهادات بعد نتيجة ناجحة ومنشورة. إذا النتيجة ظاهرة عند المرشح وما في شهادة، افتحي هالصفحة ليتم إصدارها تلقائياً.
          </p>
        </div>
        <button
          type="button"
          onClick={refetch}
          disabled={isLoading || isSubmitting}
          className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
        >
          تحديث
        </button>
      </header>

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}
      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <form onSubmit={handleVerify} className="rounded-2xl border border-[#E2E8F0] bg-white p-3">
        <label className="mb-1 block text-[11px] font-semibold text-[#64748B]" htmlFor="cert-verify">
          التحقق من كود الشهادة
        </label>
        <p className="mb-2 text-[12px] text-[#94A3B8]">
          أدخلي كود مثل CERT-XXXX للتأكد إذا الشهادة أصلية وصالحة أو ملغاة.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="cert-verify"
            value={verifyCode}
            onChange={(event) => setVerifyCode(event.target.value)}
            placeholder="CERT-XXXX"
            className="h-9 min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[13px] focus:border-[#14B8A6] focus:outline-none"
            dir="ltr"
          />
          <button
            type="submit"
            disabled={isSubmitting || !verifyCode.trim()}
            className="h-9 rounded-xl bg-[#14B8A6] px-4 text-[12px] font-semibold text-white disabled:opacity-60"
          >
            تحقق
          </button>
        </div>
        {verifyResult ? (
          <p
            className={cn(
              'mt-2 rounded-xl px-3 py-2 text-[12px] font-semibold',
              verifyResult.valid
                ? 'bg-[#ECFDF5] text-[#047857]'
                : 'bg-[#FFF1F2] text-[#BE123C]',
            )}
          >
            {verifyResult.valid ? 'الشهادة صالحة' : 'الشهادة غير صالحة أو ملغاة'}
            {verifyResult.code ? ` — ${verifyResult.code}` : ''}
            {verifyResult.issuedAt && verifyResult.issuedAt !== '—' ? ` — صدرت ${verifyResult.issuedAt}` : ''}
          </p>
        ) : null}
      </form>

      <div className="flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 lg:flex-row">
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="بحث بالكود أو المرشح أو الامتحان..."
          className="h-9 min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[13px] focus:border-[#14B8A6] focus:outline-none"
        />
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="h-9 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2 text-[13px]"
        >
          <option value="all">كل الحالات</option>
          <option value="valid">صالحة</option>
          <option value="revoked">ملغاة</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        {isLoading ? (
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">جاري تحميل الشهادات...</p>
        ) : certificates.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">
            لا توجد شهادات بعد. تظهر بعد نتيجة ناجحة ومنشورة. حدّثي الصفحة بعد ما النتيجة تننشر عند المرشح.
          </p>
        ) : (
          <table className="w-full min-w-[860px] border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] text-start text-[13px] font-semibold text-[#334155]">
                <th className="px-3 py-2">الكود</th>
                <th className="px-3 py-2">المرشح</th>
                <th className="px-3 py-2">الامتحان</th>
                <th className="px-3 py-2">تاريخ الإصدار</th>
                <th className="px-3 py-2">الحالة</th>
                <th className="px-3 py-2 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((certificate) => (
                <tr key={certificate.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 font-mono text-[12px] text-[#0A192F]" dir="ltr">
                    {certificate.code}
                  </td>
                  <td className="px-3 py-2 text-[13px] font-semibold text-[#0A192F]">
                    {certificate.candidateName}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-[#334155]">{certificate.examName}</td>
                  <td className="px-3 py-2 text-[12px] text-[#64748B]">{certificate.issuedAt}</td>
                  <td className="px-3 py-2">
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                        STATUS_STYLES[certificate.status] ?? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
                      )}
                    >
                      {getCertificateStatusLabel(certificate.status)}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => setDetails(certificate)}
                        className="rounded-lg px-2 py-1 text-[11px] font-semibold text-[#14B8A6] hover:bg-[#F0FDFA]"
                      >
                        تفاصيل
                      </button>
                      {certificate.sessionId ? (
                        <button
                          type="button"
                          onClick={() => downloadCertificate(certificate).catch(() => {})}
                          disabled={isSubmitting}
                          className="rounded-lg px-2 py-1 text-[11px] font-semibold text-[#0F766E] hover:bg-[#F0FDFA] disabled:opacity-50"
                        >
                          تحميل PDF
                        </button>
                      ) : null}
                      {canManage && certificate.status === 'valid' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setRegenerating(certificate)}
                            className="rounded-lg px-2 py-1 text-[11px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
                          >
                            إعادة إصدار
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRevoking(certificate)
                              setRevokeReason('')
                            }}
                            className="rounded-lg px-2 py-1 text-[11px] font-semibold text-[#BE123C] hover:bg-[#FFF1F2]"
                          >
                            إلغاء
                          </button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {details ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#0A192F]">تفاصيل الشهادة</h2>
            <button type="button" onClick={() => setDetails(null)} className="text-[12px] text-[#64748B]">
              إغلاق
            </button>
          </div>
          <dl className="grid gap-2 sm:grid-cols-2 text-[13px]">
            <div>
              <dt className="text-[11px] text-[#94A3B8]">الكود</dt>
              <dd className="font-mono" dir="ltr">{details.code}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#94A3B8]">الحالة</dt>
              <dd>{getCertificateStatusLabel(details.status)}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#94A3B8]">المرشح</dt>
              <dd>{details.candidateName}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#94A3B8]">الامتحان</dt>
              <dd>{details.examName}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#94A3B8]">تاريخ الإصدار</dt>
              <dd>{details.issuedAt}</dd>
            </div>
            {details.revokedReason ? (
              <div>
                <dt className="text-[11px] text-[#94A3B8]">سبب الإلغاء</dt>
                <dd>{details.revokedReason}</dd>
              </div>
            ) : null}
            {details.qrCodeData ? (
              <div className="sm:col-span-2">
                <dt className="text-[11px] text-[#94A3B8]">رابط التحقق</dt>
                <dd className="break-all font-mono text-[12px] text-[#14B8A6]" dir="ltr">
                  {details.qrCodeData}
                </dd>
              </div>
            ) : null}
          </dl>
          {details.sessionId ? (
            <button
              type="button"
              onClick={() => downloadCertificate(details).catch(() => {})}
              disabled={isSubmitting}
              className="mt-3 rounded-xl bg-[#14B8A6] px-3 py-1.5 text-[12px] font-semibold text-white disabled:opacity-50"
            >
              تحميل PDF
            </button>
          ) : null}
        </div>
      ) : null}

      <Modal
        isOpen={Boolean(revoking)}
        onClose={() => setRevoking(null)}
        showCloseButton={false}
        size="sm"
        className={CONFIRM_MODAL_CLASS_NAME}
        contentClassName="!flex-none overflow-visible p-0"
      >
        <div dir="rtl">
          <ModalHeader title="إلغاء الشهادة" onClose={() => setRevoking(null)} />
          <div className="px-2.5 py-2">
            <p className="mb-2 text-[13px] text-[#64748B]">
              سيتم إلغاء {revoking?.code}. أدخلي سبب الإلغاء (مطلوب من الـ API).
            </p>
            <TextAreaField
              value={revokeReason}
              onChange={(event) => setRevokeReason(event.target.value)}
              placeholder="سبب الإلغاء"
              rows={3}
            />
          </div>
          <ModalFooter>
            <button
              type="button"
              onClick={handleRevoke}
              disabled={isSubmitting || !revokeReason.trim()}
              className={dangerButtonClassName}
            >
              {isSubmitting ? 'جاري الإلغاء...' : 'إلغاء الشهادة'}
            </button>
            <button type="button" onClick={() => setRevoking(null)} className={secondaryButtonClassName}>
              تراجع
            </button>
          </ModalFooter>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(regenerating)}
        onClose={() => setRegenerating(null)}
        showCloseButton={false}
        size="sm"
        className={CONFIRM_MODAL_CLASS_NAME}
        contentClassName="!flex-none overflow-visible p-0"
      >
        <div dir="rtl">
          <ModalHeader title="إعادة إصدار الشهادة" onClose={() => setRegenerating(null)} />
          <div className="px-2.5 py-2 text-[13px] text-[#64748B]">
            سيتم إنشاء شهادة جديدة بكود مختلف لـ {regenerating?.candidateName}.
          </div>
          <ModalFooter>
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isSubmitting}
              className={primaryButtonClassName}
            >
              {isSubmitting ? 'جاري الإصدار...' : 'إعادة الإصدار'}
            </button>
            <button type="button" onClick={() => setRegenerating(null)} className={secondaryButtonClassName}>
              تراجع
            </button>
          </ModalFooter>
        </div>
      </Modal>
    </div>
  )
}
