import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  CameraIcon,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  LockIcon,
  SparkleIcon,
} from '../components/icons.jsx'
import {
  CardTitle,
  PrimaryButton,
  RuleRow,
  SoftCard,
  StatusPill,
  StickyActionBar,
  gridGapClassName,
} from '../components/ui.jsx'
import { useCandidateExam } from '../features/exams/hooks/useCandidateExams.js'
import { cn } from '@/common/utils/cn.js'

export default function AssessmentDetailsPage() {
  const navigate = useNavigate()
  const { examId } = useParams()
  const { exam, isLoading, error, refetch } = useCandidateExam(examId)

  if (isLoading) {
    return (
      <SoftCard>
        <p className="text-[12px] text-[#94A3B8]">جاري تحميل تفاصيل التقييم…</p>
      </SoftCard>
    )
  }

  if (error || !exam) {
    return (
      <div>
        <div className="mb-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-[#E8EDF2] bg-white text-[#64748B] hover:text-[#0F172A]"
            aria-label="رجوع"
          >
            <ChevronIcon direction="end" className="size-3.5" />
          </button>
          <h1 className="text-[18px] font-bold text-[#0F172A]">تفاصيل التقييم</h1>
        </div>
        <SoftCard className="border-[#FECACA] bg-[#FEF2F2]">
          <p className="text-[12px] font-semibold text-[#DC2626]">
            {error || 'التقييم غير موجود.'}
          </p>
          <button
            type="button"
            onClick={refetch}
            className="mt-2 text-[12px] font-semibold text-[#0F766E] underline"
          >
            إعادة المحاولة
          </button>
        </SoftCard>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-[#E8EDF2] bg-white text-[#64748B] hover:text-[#0F172A]"
          aria-label="رجوع"
        >
          <ChevronIcon direction="end" className="size-3.5" />
        </button>
        <h1 className="text-[18px] font-bold text-[#0F172A]">تفاصيل التقييم</h1>
      </div>

      <div className="rounded-xl bg-[#0F172A] p-4 text-white sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {exam.badges.map((badge) => (
            <StatusPill key={badge} tone="outline">
              {badge}
            </StatusPill>
          ))}
        </div>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-[20px] font-bold leading-7 sm:text-[22px]">{exam.title}</h2>
            <p className="mt-1.5 text-[12px] font-semibold text-[#5EEAD4]">{exam.code}</p>
          </div>
          <Link to={`/candidate/assessments/${exam.id}/setup`} className="hidden lg:block">
            <PrimaryButton>
              بدء التقييم
              <span aria-hidden>←</span>
            </PrimaryButton>
          </Link>
        </div>
      </div>

      <div className={cn('mt-3 grid grid-cols-2 lg:grid-cols-4', gridGapClassName)}>
        <StatCard value={String(exam.questionsCount)} label="الأسئلة" />
        <StatCard value={`${exam.durationMinutes} دقيقة`} label="المدة" />
        <StatCard value={`${exam.passMark}%`} label="درجة النجاح" />
        <StatCard value={String(exam.difficulty)} label="الصعوبة" />
      </div>

      <div className={cn('mt-3 grid lg:grid-cols-2', gridGapClassName)}>
        <SoftCard>
          <CardTitle>نظرة عامة</CardTitle>
          <p className="mt-1.5 text-[12px] leading-5 text-[#64748B]">{exam.description}</p>
          <div className="mt-2 divide-y divide-[#F1F5F9]">
            <RuleRow icon={SparkleIcon} label="امتحان تكيفي" enabled={exam.adaptive} />
            <RuleRow icon={CheckIcon} label="عشوائي" enabled={exam.randomized} />
          </div>
        </SoftCard>

        <SoftCard>
          <CardTitle>قواعد التقييم</CardTitle>
          <div className="mt-1.5 divide-y divide-[#F1F5F9]">
            {exam.rules.map((rule) => (
              <RuleRow key={rule.key} icon={CheckIcon} label={rule.label} enabled={rule.enabled} />
            ))}
          </div>
        </SoftCard>

        <SoftCard>
          <CardTitle>بروتوكولات الأمان</CardTitle>
          <div className="mt-1.5 divide-y divide-[#F1F5F9]">
            <RuleRow
              icon={CameraIcon}
              label="الكاميرا مطلوبة"
              enabled={exam.webcamRequired}
            />
            <RuleRow
              icon={LockIcon}
              label="متصفح مقفول"
              enabled={exam.lockdownBrowser}
            />
          </div>
        </SoftCard>

        <SoftCard>
          <CardTitle>النشر</CardTitle>
          <div className="mt-1.5 divide-y divide-[#F1F5F9]">
            <RuleRow icon={CheckIcon} label="منشور" enabled={exam.isPublished} />
            <RuleRow icon={ClockIcon} label="تاريخ النشر" value={exam.publishedAt} />
            <RuleRow icon={ClockIcon} label="آخر تحديث" value={exam.updatedAt} />
          </div>
        </SoftCard>
      </div>

      <StickyActionBar className="lg:hidden">
        <p className="text-[12px] text-[#64748B]">جاهز لبدء التقييم؟</p>
        <Link to={`/candidate/assessments/${exam.id}/setup`} className="w-full sm:w-auto">
          <PrimaryButton className="w-full">
            بدء التقييم
            <span aria-hidden>←</span>
          </PrimaryButton>
        </Link>
      </StickyActionBar>
    </div>
  )
}

function StatCard({ value, label }) {
  return (
    <SoftCard className="text-center !py-3">
      <p className="text-[15px] font-bold text-[#0F172A]">{value}</p>
      <p className="mt-0.5 text-[10.5px] text-[#94A3B8]">{label}</p>
    </SoftCard>
  )
}
