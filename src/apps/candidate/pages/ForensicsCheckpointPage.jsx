import { useNavigate, useParams } from 'react-router-dom'
import { MOCK_CHECKPOINT_CHECKS } from '../constants/candidateMockData.js'
import {
  CameraIcon,
  CheckIcon,
  InfoIcon,
  LockIcon,
  MicIcon,
} from '../components/icons.jsx'
import {
  CardTitle,
  PageHeader,
  PrimaryButton,
  ProgressBar,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useStartExamSession } from '../features/exams/hooks/useExamSession.js'
import { cn } from '@/common/utils/cn.js'

const ICONS = {
  gps: LockIcon,
  camera: CameraIcon,
  mic: MicIcon,
  root: LockIcon,
}

export default function ForensicsCheckpointPage() {
  const { examId } = useParams()
  const navigate = useNavigate()
  const { start, isStarting, error, setError } = useStartExamSession()

  const handleStart = async () => {
    setError('')
    try {
      const session = await start(examId)
      if (!session?.id) {
        setError('لم يُرجع الـ API معرّف جلسة.')
        return
      }

      if (!session.hasCurrentItem) {
        setError(
          'بدأت الجلسة لكن بدون سؤال حالي (session_item_id = null). راجع: Section + Blueprint + اعتماد السؤال + القياس النفسي + Enrollment.',
        )
        navigate(`/candidate/exam/${session.id}`)
        return
      }

      navigate(`/candidate/exam/${session.id}`)
    } catch {
      // Error shown from hook.
    }
  }

  return (
    <div>
      <div className="mb-2">
        <StatusPill>بروتوكول الأمان v4.2</StatusPill>
      </div>
      <PageHeader
        title="نقطة التحقق الأمني"
        description="بعد التحقق سيتم إنشاء جلسة الامتحان عبر POST /exam-sessions."
      />

      {error ? (
        <div className="mb-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <div className="relative overflow-hidden rounded-xl bg-[#0F172A] p-4 text-white lg:col-span-4 lg:min-h-[220px]">
          <p className="text-[13px] font-semibold">سلامة الأجهزة: تم التحقق</p>
          <div className="mt-10 flex items-end justify-between">
            <span className="text-[40px] font-bold leading-none text-white/15">01</span>
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#14B8A6]/20 text-[#5EEAD4]">
              <LockIcon className="size-5" />
            </span>
          </div>
          <ProgressBar value={100} className="mt-5 bg-white/10" barClassName="bg-[#14B8A6]" />
        </div>

        <SoftCard className="lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <CardTitle>حالة التدقيق الإلزامي</CardTitle>
            <span className="text-[10px] font-bold uppercase tracking-wide text-[#14B8A6]">
              ٤ من ٤ فحوصات مكتملة
            </span>
          </div>
          <div className={cn('grid md:grid-cols-2', gridGapClassName)}>
            {MOCK_CHECKPOINT_CHECKS.map((check) => {
              const Icon = ICONS[check.id] ?? CheckIcon
              return (
                <div
                  key={check.id}
                  className="flex items-center gap-2.5 rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] p-2.5"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold leading-4">{check.title}</p>
                    <p className="text-[10px] text-[#94A3B8]">{check.subtitle}</p>
                  </div>
                  <StatusPill className="shrink-0">
                    <CheckIcon className="size-2.5" />
                    {check.status}
                  </StatusPill>
                </div>
              )
            })}
          </div>
        </SoftCard>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2 rounded-lg bg-[#14B8A6] px-3 py-2.5 text-[11px] font-medium text-white sm:max-w-lg">
          <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
          <p>سيتم بدء الجلسة الآن على الخادم وربطها بتسجيلك في الامتحان.</p>
        </div>
        <PrimaryButton onClick={handleStart} disabled={isStarting}>
          {isStarting ? 'جاري بدء الجلسة...' : 'بدء جلسة الامتحان'}
          <span aria-hidden>←</span>
        </PrimaryButton>
      </div>
    </div>
  )
}
