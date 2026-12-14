import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  BanIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  LockIcon,
  MicIcon,
} from '../components/icons.jsx'
import {
  CardTitle,
  PrimaryButton,
  ProgressBar,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useCandidateExam } from '../features/exams/hooks/useCandidateExams.js'
import { cn } from '@/common/utils/cn.js'

export default function AssessmentSetupPage() {
  const { examId } = useParams()
  const navigate = useNavigate()
  const [acknowledged, setAcknowledged] = useState(true)
  const { exam, isLoading, error, refetch } = useCandidateExam(examId)

  if (isLoading) {
    return (
      <SoftCard>
        <p className="text-[12px] text-[#94A3B8]">جاري تحميل إعداد التقييم…</p>
      </SoftCard>
    )
  }

  if (error || !exam) {
    return (
      <SoftCard className="border-[#FECACA] bg-[#FEF2F2]">
        <p className="text-[12px] font-semibold text-[#DC2626]">
          {error || 'تعذر تحميل التقييم.'}
        </p>
        <button
          type="button"
          onClick={refetch}
          className="mt-2 text-[12px] font-semibold text-[#0F766E] underline"
        >
          إعادة المحاولة
        </button>
      </SoftCard>
    )
  }

  return (
    <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
      <div className={cn('flex flex-col lg:col-span-7', gridGapClassName)}>
        <SoftCard className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusPill>
              <CheckIcon className="size-3" />
              {exam.statusLabel}
            </StatusPill>
            <StatusPill tone="muted">
              <ClockIcon className="size-3" />
              {exam.durationMinutes} دقيقة
            </StatusPill>
          </div>
          <div>
            <h1 className="text-[20px] font-bold leading-7 text-[#0F172A] sm:text-[22px]">
              {exam.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-[12.5px] leading-5 text-[#64748B]">
              {exam.longDescription}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <MiniStat label="الأسئلة" value={`${exam.questionsCount}`} />
            <MiniStat label="الصعوبة" value={String(exam.difficulty || '—')} />
            <MiniStat label="درجة النجاح" value={`${exam.passMark}%`} />
          </div>
        </SoftCard>

        <div className={cn('grid md:grid-cols-2', gridGapClassName)}>
          <SoftCard>
            <CardTitle>متطلبات النظام</CardTitle>
            <div className="mt-2.5 space-y-1.5">
              <CheckItem
                title="Chrome v98+ أو Firefox v102+"
                subtitle="يجب أن يدعم المتصفح تسريع العتاد"
              />
              <CheckItem
                title="اتصال مستقر بسرعة 10Mbps"
                subtitle="يُفضّل الاتصال السلكي على اللاسلكي"
              />
            </div>
          </SoftCard>

          <SoftCard>
            <CardTitle>إعداد الأجهزة</CardTitle>
            <div className="mt-2.5 space-y-1.5">
              <CheckItem
                icon={CameraIcon}
                title="كاميرا ويب عالية الدقة مفعّلة"
                subtitle="يجب أن تكون على مستوى العين"
              />
              <CheckItem
                icon={MicIcon}
                title="ميكروفون نشط"
                subtitle="يُسمح ببرامج إلغاء الضوضاء"
              />
            </div>
          </SoftCard>
        </div>

        <div className="rounded-xl bg-[#0F172A] p-4 text-white">
          <h2 className="text-[13px] font-bold">تجهيز مكانك</h2>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-[#CBD5E1]">
            تأكد أنك في غرفة هادئة وجيدة الإضاءة قبل بدء الجلسة.
          </p>
        </div>
      </div>

      <div className={cn('flex flex-col lg:col-span-5', gridGapClassName)}>
        <SoftCard className="border-[#FECACA]/80">
          <div className="mb-2 flex items-center gap-1.5 text-[#DC2626]">
            <LockIcon className="size-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wide">بروتوكول الأمان</span>
          </div>
          <CardTitle>جلسة مراقبة</CardTitle>
          <div className="mt-2.5 space-y-2.5">
            <BanItem
              title="غير مسموح بلقطات الشاشة"
              subtitle="قد يتم إنهاء الجلسة عند المخالفة"
            />
            <BanItem
              title="منع الشاشات المزدوجة"
              subtitle="يُسمح بشاشة واحدة نشطة أثناء الامتحان"
            />
          </div>
        </SoftCard>

        <SoftCard>
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">جاهز للبدء</p>
          <div className="mt-1.5 flex items-center justify-between text-[12px]">
            <span className="text-[#64748B]">حالة الفحص المسبق</span>
            <span className="font-semibold">جاهز</span>
          </div>
          <ProgressBar value={100} className="mt-2.5" />
          <label className="mt-3 flex items-start gap-2 text-[12px] leading-5 text-[#64748B]">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(event) => setAcknowledged(event.target.checked)}
              className="mt-0.5 size-3.5 rounded border-[#CBD5E1] accent-[#0F172A]"
            />
            <span>
              أقرّ بأنني قرأت بروتوكولات الأمان وأوافق على بدء جلسة مدتها {exam.durationMinutes}{' '}
              دقيقة.
            </span>
          </label>
        </SoftCard>

        <PrimaryButton
          tone="black"
          className="w-full sm:w-full"
          disabled={!acknowledged}
          onClick={() => navigate(`/candidate/assessments/${exam.id}/checkpoint`)}
        >
          موافقة والمتابعة
          <span aria-hidden>←</span>
        </PrimaryButton>
        <p className="text-center text-[11px] text-[#94A3B8]">
          في الخطوة التالية سيتم إنشاء جلسة الامتحان عبر الـ API.
        </p>
        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
          <span>الدعم الفني</span>
          <Link to="/candidate/settings" className="font-semibold text-[#0F172A]">
            الإعدادات
          </Link>
        </div>
      </div>
    </div>
  )
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] px-2 py-2 text-center">
      <p className="text-[9px] font-bold uppercase tracking-wide text-[#94A3B8]">{label}</p>
      <p className="mt-0.5 text-[11px] font-bold text-[#0F172A]">{value}</p>
    </div>
  )
}

function CheckItem({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] p-2">
      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0F172A]">
        {Icon ? <Icon className="size-3.5" /> : <CheckIcon className="size-3.5" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold leading-4">{title}</p>
        <p className="text-[10px] text-[#94A3B8]">{subtitle}</p>
      </div>
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#0F172A] text-white">
        <CheckIcon className="size-3" />
      </span>
    </div>
  )
}

function BanItem({ title, subtitle }) {
  return (
    <div className="flex items-start gap-2">
      <span
        className="mt-0.5 inline-flex items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]"
        style={{ width: 22, height: 22 }}
      >
        <BanIcon className="size-3" />
      </span>
      <div>
        <p className="text-[12px] font-semibold leading-4">{title}</p>
        <p className="text-[10px] text-[#94A3B8]">{subtitle}</p>
      </div>
    </div>
  )
}
