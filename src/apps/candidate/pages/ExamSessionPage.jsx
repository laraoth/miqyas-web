import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  FlagIcon,
  RefreshIcon,
} from '../components/icons.jsx'
import {
  PrimaryButton,
  ProgressBar,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useCandidateExam } from '../features/exams/hooks/useCandidateExams.js'
import { useExamSession } from '../features/exams/hooks/useExamSession.js'
import { formatRemaining } from '../features/exams/mappers/candidateExamSessionMapper.js'
import { cn } from '@/common/utils/cn.js'

export default function ExamSessionPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const {
    session,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    submitMcq,
    submitShortAnswer,
    complete,
  } = useExamSession(sessionId)

  const { exam } = useCandidateExam(session?.examId)
  const [selectedOptionId, setSelectedOptionId] = useState('')
  const [shortAnswer, setShortAnswer] = useState('')
  const [clock, setClock] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setClock(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setSelectedOptionId('')
    setShortAnswer('')
  }, [session?.sessionItemId])

  const totalQuestions = Math.max(
    Number(exam?.questionsCount) || 0,
    session?.questionIndex || 0,
    session?.respondedCount || 0,
  )
  const answered = session?.respondedCount ?? 0
  const progress = useMemo(() => {
    if (!totalQuestions) return answered > 0 ? 100 : 0
    return Math.min(100, Math.round((answered / totalQuestions) * 1000) / 10)
  }, [answered, totalQuestions])

  const remainingLabel = useMemo(
    () => formatRemaining(exam?.durationMinutes, session?.startedAt),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- clock refreshes label
    [exam?.durationMinutes, session?.startedAt, clock],
  )

  const goToSubmit = () => navigate(`/candidate/exam/${sessionId}/submit`)

  const handleSubmitAnswer = async () => {
    try {
      let updated = session
      const questionType = session?.question?.type || 'mcq'

      if (questionType === 'short_answer') {
        if (!shortAnswer.trim()) return
        updated = await submitShortAnswer(shortAnswer.trim())
      } else {
        if (!selectedOptionId) return
        updated = await submitMcq(selectedOptionId)
      }

      if (!updated?.hasCurrentItem || updated.state === 'completed') {
        goToSubmit()
      }
    } catch {
      // Hook surfaces error.
    }
  }

  const handleFinish = async () => {
    try {
      await complete()
      goToSubmit()
    } catch {
      // Hook surfaces error.
    }
  }

  if (isLoading) {
    return (
      <SoftCard>
        <p className="text-[12px] text-[#94A3B8]">جاري تحميل الجلسة…</p>
      </SoftCard>
    )
  }

  if (!session) {
    return (
      <SoftCard className="border-[#FECACA] bg-[#FEF2F2]">
        <p className="text-[12px] font-semibold text-[#DC2626]">
          {error || 'تعذر العثور على الجلسة.'}
        </p>
      </SoftCard>
    )
  }

  const question = session.question
  const choices = question?.choices?.filter((choice) => choice.id) ?? []

  return (
    <div className={cn('flex flex-col', gridGapClassName)}>
      <SoftCard className="!py-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusPill tone="muted">
                <RefreshIcon className="size-2.5 animate-spin" />
                نبض الجلسة
              </StatusPill>
              <StatusPill tone="muted">
                <ClockIcon className="size-2.5" />
                {remainingLabel}
              </StatusPill>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#94A3B8]">
                سؤال {session.questionIndex || answered + (session.hasCurrentItem ? 1 : 0)}
                {totalQuestions ? ` من ${totalQuestions}` : ''}
              </p>
            </div>
            <h1 className="mt-1.5 text-[18px] font-bold leading-6 text-[#0F172A] sm:text-[20px]">
              {exam?.title || 'جلسة الامتحان'}
            </h1>
            <div className="mt-2 flex max-w-md items-center gap-2">
              <ProgressBar value={progress} className="flex-1" />
              <span className="shrink-0 text-[10px] font-semibold text-[#64748B]">
                {progress}% مكتمل
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] px-2 py-1 text-[11px] font-bold text-[#334155]">
              {session.state}
            </span>
            <button
              type="button"
              onClick={handleFinish}
              disabled={isSubmitting}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E8EDF2] bg-white px-2.5 text-[11px] font-semibold text-[#64748B] hover:text-[#0F172A] disabled:opacity-50"
            >
              إنهاء الجلسة
              <ChevronIcon className="size-3" />
            </button>
          </div>
        </div>
      </SoftCard>

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-[12px] text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      {!session.hasCurrentItem ? (
        <SoftCard className="space-y-3">
          <p className="text-[13px] font-semibold text-[#0F172A]">لا يوجد سؤال حالي في الجلسة</p>
          <p className="text-[12px] leading-5 text-[#64748B]">
            إما انتهت الأسئلة أو بنية الامتحان ناقصة (Section / Blueprint / اعتماد / قياس نفسي).
            يمكنك إنهاء الجلسة الآن.
          </p>
          <p className="font-mono text-[11px] text-[#94A3B8]" dir="ltr">
            session_id: {session.id}
          </p>
          <PrimaryButton tone="black" onClick={handleFinish} disabled={isSubmitting}>
            <CheckIcon className="size-3.5" />
            {isSubmitting ? 'جاري الإنهاء...' : 'إنهاء وتسليم الجلسة'}
          </PrimaryButton>
        </SoftCard>
      ) : (
        <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
          <SoftCard className="space-y-3 lg:col-span-8">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <StatusPill tone="muted">#{session.questionIndex || 1}</StatusPill>
                <StatusPill>{question?.type || 'mcq'}</StatusPill>
              </div>
              <span className="text-[#94A3B8]" aria-hidden>
                <FlagIcon className="size-3.5" />
              </span>
            </div>

            {question?.text ? (
              <p className="text-[13.5px] font-semibold leading-6 text-[#0F172A]">
                {question.text}
              </p>
            ) : (
              <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-[12px] text-[#92400E]">
                الجلسة فيها سؤال حالي، لكن `GET .../current-question` لم يُرجع نص السؤال/الخيارات.
                تأكدي أن الـ API الجديد يعمل وأن الرد يتضمن `question_text` و`choices`.
                <p className="mt-1 font-mono text-[10px]" dir="ltr">
                  session_item_id: {session.sessionItemId}
                  <br />
                  question_version_id: {session.questionVersionId || '—'}
                </p>
              </div>
            )}

            {(question?.type || 'mcq') === 'short_answer' ? (
              <textarea
                value={shortAnswer}
                onChange={(event) => setShortAnswer(event.target.value)}
                rows={4}
                className="w-full rounded-lg border border-[#E8EDF2] px-3 py-2 text-[13px] text-[#0F172A] outline-none focus:border-[#14B8A6]"
                placeholder="اكتب إجابتك هنا..."
              />
            ) : choices.length > 0 ? (
              <div className="space-y-1.5">
                {choices.map((option) => {
                  const selected = selectedOptionId === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={cn(
                        'flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-start transition',
                        selected
                          ? 'border-[#CBD5E1] bg-[#F8FAFC]'
                          : 'border-[#E8EDF2] bg-white hover:border-[#D6DEE8]',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border-2',
                          selected ? 'border-[#0F172A] bg-[#0F172A]' : 'border-[#CBD5E1]',
                        )}
                      >
                        {selected ? <span className="size-1.5 rounded-full bg-white" /> : null}
                      </span>
                      <span className="text-[12.5px] font-semibold leading-5 text-[#0F172A]">
                        {option.text}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : null}
          </SoftCard>

          <div className={cn('flex flex-col lg:col-span-4', gridGapClassName)}>
            <SoftCard className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">
                حالة الإرسال
              </p>
              <p className="text-[12px] text-[#64748B]">
                يتم إرسال `time_spent_seconds` و `time_elapsed_from_start_seconds` تلقائياً كأرقام.
              </p>
              <PrimaryButton
                tone="black"
                className="w-full sm:w-full"
                disabled={
                  isSubmitting ||
                  ((question?.type || 'mcq') === 'short_answer'
                    ? !shortAnswer.trim()
                    : !selectedOptionId)
                }
                onClick={handleSubmitAnswer}
              >
                <CheckIcon className="size-3.5" />
                {isSubmitting ? 'جاري الإرسال...' : 'إرسال الإجابة'}
              </PrimaryButton>
            </SoftCard>

            <div className="grid gap-2 rounded-lg bg-[#F1F5F9] px-3 py-2.5 text-center sm:grid-cols-3 lg:grid-cols-1 lg:text-start">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#94A3B8]">
                  معرّف الجلسة
                </p>
                <p className="break-all font-mono text-[10px] font-bold" dir="ltr">
                  {session.id}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#94A3B8]">
                  الإجابات
                </p>
                <p className="text-[11px] font-bold">{session.respondedCount}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#94A3B8]">
                  آخر نبض
                </p>
                <p className="text-[11px] font-bold">
                  {session.lastHeartbeatAt
                    ? new Date(session.lastHeartbeatAt).toLocaleTimeString('ar-SA')
                    : '—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
