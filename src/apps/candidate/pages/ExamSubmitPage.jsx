import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckIcon, LockIcon, RefreshIcon } from '../components/icons.jsx'
import {
  CardTitle,
  PrimaryButton,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useExamSession } from '../features/exams/hooks/useExamSession.js'
import { cn } from '@/common/utils/cn.js'

export default function ExamSubmitPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { session, isLoading, isSubmitting, error, complete } = useExamSession(sessionId)
  const [completedLocally, setCompletedLocally] = useState(false)

  useEffect(() => {
    if (!session || session.state !== 'in_progress' || completedLocally) return undefined

    let cancelled = false
    ;(async () => {
      try {
        await complete()
        if (!cancelled) setCompletedLocally(true)
      } catch {
        // Keep page usable; user can retry.
      }
    })()

    return () => {
      cancelled = true
    }
  }, [session, complete, completedLocally])

  const isCompleted = session?.state === 'completed' || completedLocally

  useEffect(() => {
    if (!isCompleted) return undefined
    navigate(`/candidate/exam/${sessionId}/result`, { replace: true })
    return undefined
  }, [isCompleted, navigate, sessionId])

  if (isLoading && !session) {
    return (
      <SoftCard>
        <p className="text-[12px] text-[#94A3B8]">جاري تجهيز التسليم…</p>
      </SoftCard>
    )
  }

  return (
    <div>
      <div className="mb-4 border-b border-[#E8EDF2] pb-3.5">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">
          سلامة العملية
        </p>
        <h1 className="mt-1 text-[20px] font-bold leading-7 text-[#0F172A] sm:text-[22px]">
          {isCompleted ? 'تم إنهاء الجلسة بنجاح' : 'جاري إنهاء الجلسة...'}
        </h1>
      </div>

      {error ? (
        <div className="mb-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {error}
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
        <StatusPill tone="muted">{session?.state || '...'}</StatusPill>
      </div>

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <SoftCard className="space-y-3.5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>حالة التسليم</CardTitle>
            <StatusPill tone="muted">
              {isSubmitting || !isCompleted ? (
                <>
                  <RefreshIcon className="size-2.5 animate-spin" />
                  جاري الإكمال
                </>
              ) : (
                <>
                  <CheckIcon className="size-2.5" />
                  مكتمل
                </>
              )}
            </StatusPill>
          </div>

          <div className="space-y-2 text-[12px] text-[#64748B]">
            <p>تم استدعاء `POST /exam-sessions/{'{sessionId}'}/complete`.</p>
            <p>عدد الإجابات المرسلة: {session?.respondedCount ?? 0}</p>
            {session?.endedAt ? (
              <p>وقت الإنهاء: {new Date(session.endedAt).toLocaleString('ar-SA')}</p>
            ) : null}
          </div>

          {!isCompleted ? (
            <PrimaryButton tone="black" onClick={() => complete()} disabled={isSubmitting}>
              {isSubmitting ? 'جاري الإنهاء...' : 'إعادة محاولة الإنهاء'}
            </PrimaryButton>
          ) : null}
        </SoftCard>

        <div className="rounded-xl bg-[#0F172A] p-4 text-white lg:col-span-5">
          <div className="flex items-center gap-1.5 text-[#5EEAD4]">
            <LockIcon className="size-3.5" />
            <span className="text-[12px] font-semibold">
              {isCompleted ? 'الجلسة مغلقة' : 'جاري الإغلاق...'}
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-5 text-[#CBD5E1]">
            بعد إنهاء الجلسة تنتقل لصفحة النتيجة. لامتحان MCQ تظهر الدرجة خلال ثوانٍ بعد الحساب والنشر التلقائي.
          </p>
          <div className="mt-3 flex flex-col gap-1.5">
            {isCompleted ? (
              <PrimaryButton
                tone="white"
                className="w-full sm:w-full"
                onClick={() => navigate(`/candidate/exam/${sessionId}/result`)}
              >
                عرض النتيجة
              </PrimaryButton>
            ) : null}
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
              onClick={() => navigate('/candidate')}
            >
              لوحة المرشح
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
