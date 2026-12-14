import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckIcon, LockIcon, RefreshIcon } from '../components/icons.jsx'
import {
  CardTitle,
  PrimaryButton,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useCandidateExam } from '../features/exams/hooks/useCandidateExams.js'
import { useExamSessionResult } from '../features/exams/hooks/useExamSessionResult.js'
import { downloadSessionCertificate } from '@/apps/tenant-admin/features/certificates/services/certificateService.js'
import { getApiErrorMessage } from '@/apps/tenant-admin/features/certificates/mappers/certificateMapper.js'
import { cn } from '@/common/utils/cn.js'

function waitingMessage(result, isCalculating) {
  if (isCalculating || result?.calculating || result?.unavailableReason === 'not_ready') {
    return 'جاري حساب النتيجة بعد إنهاء الجلسة. حدّثي الصفحة إذا استمرت هالحالة.'
  }

  if (result?.pendingEvaluations > 0 || result?.resultStatus === 'provisional') {
    return 'النتيجة لسا قيد التصحيح. تظهر الدرجة هنا بعد اكتمال التقييم اليدوي ونشر النتيجة.'
  }

  if (result?.isFinal && !result?.isPublished) {
    return 'النتيجة جاهزة عند الإدارة، وبانتظار النشر. بعد النشر تظهر درجتك هنا.'
  }

  return 'تم إنهاء الجلسة. النتيجة تظهر هنا بعد الحساب والنشر.'
}

function statusLabel(result, isPublished, isCalculating) {
  if (isCalculating || result?.calculating || result?.unavailableReason === 'not_ready') {
    return 'قيد الحساب'
  }
  if (isPublished) return 'منشورة'
  if (result?.pendingEvaluations > 0 || result?.resultStatus === 'provisional') {
    return 'بانتظار التصحيح'
  }
  return 'بانتظار النشر'
}

export default function ExamResultPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { session, result, isLoading, isCalculating, error, refetch } =
    useExamSessionResult(sessionId)
  const { exam } = useCandidateExam(result?.examId || session?.examId)
  const examName = exam?.name || result?.examName || 'التقييم'
  const [certificateError, setCertificateError] = useState('')
  const [isDownloadingCertificate, setIsDownloadingCertificate] = useState(false)

  const handleDownloadCertificate = async () => {
    setCertificateError('')
    setIsDownloadingCertificate(true)
    try {
      await downloadSessionCertificate(sessionId)
    } catch (requestError) {
      setCertificateError(
        getApiErrorMessage(
          requestError,
          'تعذر تحميل الشهادة. لازم تكون النتيجة ناجحة ومنشورة، والشهادة صادرة من لوحة المدير.',
        ),
      )
    } finally {
      setIsDownloadingCertificate(false)
    }
  }

  if (isLoading) {
    return (
      <SoftCard>
        <p className="text-[12px] text-[#94A3B8]">جاري تحميل النتيجة…</p>
      </SoftCard>
    )
  }

  const isPublished = Boolean(result?.isPublished)
  const isPassing = result?.isPassing
  const canDownloadCertificate = isPublished && isPassing === true
  const calculating = Boolean(
    isCalculating || result?.calculating || result?.unavailableReason === 'not_ready',
  )

  return (
    <div>
      <div className="mb-4 border-b border-[#E8EDF2] pb-3.5">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">
          نتيجة الجلسة
        </p>
        <h1 className="mt-1 text-[20px] font-bold leading-7 text-[#0F172A] sm:text-[22px]">
          {isPublished ? examName : calculating ? 'جاري حساب النتيجة' : 'تم إنهاء الجلسة'}
        </h1>
      </div>

      {error ? (
        <div className="mb-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {certificateError ? (
        <div className="mb-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {certificateError}
        </div>
      ) : null}

      <div className="mb-3 flex items-center justify-between rounded-xl border border-[#E8EDF2] bg-white px-3.5 py-2.5">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wide text-[#94A3B8]">
            معرّف الجلسة
          </p>
          <p className="font-mono text-[12.5px] font-bold" dir="ltr">
            {sessionId}
          </p>
        </div>
        <StatusPill tone={isPublished ? 'teal' : calculating ? 'dark' : 'muted'}>
          {calculating ? (
            <>
              <RefreshIcon className="size-2.5 animate-spin" />
              {statusLabel(result, isPublished, calculating)}
            </>
          ) : (
            statusLabel(result, isPublished, calculating)
          )}
        </StatusPill>
      </div>

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <SoftCard className="space-y-3.5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>{isPublished ? 'ملخص النتيجة' : 'حالة النتيجة'}</CardTitle>
            {isPublished ? (
              <StatusPill tone={isPassing ? 'teal' : 'danger'}>
                {isPassing ? 'ناجح' : 'راسب'}
              </StatusPill>
            ) : (
              <StatusPill tone="muted">
                {calculating ? 'قيد الحساب' : 'غير منشورة'}
              </StatusPill>
            )}
          </div>

          {isPublished ? (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <ScoreStat label="النسبة" value={result.percentage != null ? `${result.percentage}%` : '—'} />
                <ScoreStat
                  label="الدرجة"
                  value={
                    result.rawScore != null && result.maxScore != null
                      ? `${result.rawScore} / ${result.maxScore}`
                      : '—'
                  }
                />
                <ScoreStat label="التقدير" value={result.gradeLetter || '—'} />
                <ScoreStat label="الحالة" value={isPassing ? 'ناجح' : 'راسب'} />
              </div>

              {result.publishedAt ? (
                <p className="text-[12px] text-[#64748B]">نُشرت في {result.publishedAt}</p>
              ) : null}

              {result.breakdown.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-[#475569]">تفصيل الأسئلة</p>
                  {result.breakdown.map((item, index) => (
                    <div
                      key={item.question_id ?? index}
                      className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 text-[12px]"
                    >
                      <span className="text-[#475569]">سؤال {index + 1}</span>
                      <span className="font-semibold text-[#0F172A]">
                        {item.score_awarded ?? 0}
                        {item.max_score_possible != null ? ` / ${item.max_score_possible}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <p className="text-[12.5px] leading-5 text-[#64748B]">
              {waitingMessage(result, calculating)}
            </p>
          )}

          <div className="flex flex-col gap-1.5 sm:flex-row">
            <PrimaryButton tone="black" onClick={refetch}>
              <RefreshIcon className="size-3.5" />
              تحديث النتيجة
            </PrimaryButton>
            {canDownloadCertificate ? (
              <PrimaryButton
                onClick={handleDownloadCertificate}
                disabled={isDownloadingCertificate}
              >
                {isDownloadingCertificate ? 'جاري التحميل...' : 'تحميل الشهادة'}
              </PrimaryButton>
            ) : null}
          </div>
        </SoftCard>

        <div className="rounded-xl bg-[#0F172A] p-4 text-white lg:col-span-5">
          <div className="flex items-center gap-1.5 text-[#5EEAD4]">
            {isPublished ? <CheckIcon className="size-3.5" /> : <LockIcon className="size-3.5" />}
            <span className="text-[12px] font-semibold">
              {isPublished ? 'النتيجة متاحة' : calculating ? 'جاري الحساب' : 'الجلسة مغلقة'}
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-5 text-[#CBD5E1]">
            {isPublished
              ? isPassing
                ? 'الامتحان ناجح ومنشور. يمكنك تحميل شهادة PDF من هنا.'
                : 'النتيجة منشورة. الشهادة تصدر فقط إذا كانت النتيجة ناجحة.'
              : 'لامتحان MCQ الحساب والنشر يصيران تلقائياً بعد ثوانٍ. الأسئلة اليدوية تنتظر تصحيح المقيّم ثم النشر.'}
          </p>
          <div className="mt-3 flex flex-col gap-1.5">
            <PrimaryButton
              tone="white"
              className="w-full sm:w-full"
              onClick={() => navigate('/candidate/assessments')}
            >
              العودة للتقييمات
            </PrimaryButton>
            <button
              type="button"
              className="h-9 w-full rounded-lg border border-white/25 px-3 text-[12px] font-semibold text-white"
              onClick={() => navigate('/candidate/analytics')}
            >
              التحليلات والشهادات
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ScoreStat({ label, value }) {
  return (
    <div className="rounded-lg bg-[#F8FAFC] px-2.5 py-2">
      <p className="text-[10px] font-semibold text-[#94A3B8]">{label}</p>
      <p className="mt-0.5 text-[16px] font-bold text-[#0F172A]">{value}</p>
    </div>
  )
}
