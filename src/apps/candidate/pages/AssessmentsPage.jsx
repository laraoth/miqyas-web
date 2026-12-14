import { Link } from 'react-router-dom'
import { ChevronIcon, ClockIcon } from '../components/icons.jsx'
import { PageHeader, SoftCard, StatusPill, gridGapClassName } from '../components/ui.jsx'
import { useCandidateExams } from '../features/exams/hooks/useCandidateExams.js'
import { cn } from '@/common/utils/cn.js'

export default function AssessmentsPage() {
  const { exams, isLoading, error, refetch } = useCandidateExams()

  return (
    <div>
      <PageHeader
        title="التقييمات المتاحة"
        description="اختر التقييم الذي تريد البدء به ثم تابع إلى نقطة التحقق."
      />

      {error ? (
        <SoftCard className="mb-4 border-[#FECACA] bg-[#FEF2F2]">
          <p className="text-[12px] font-semibold text-[#DC2626]">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-2 text-[12px] font-semibold text-[#0F766E] underline"
          >
            إعادة المحاولة
          </button>
        </SoftCard>
      ) : null}

      {isLoading ? (
        <SoftCard>
          <p className="text-[12px] text-[#94A3B8]">جاري تحميل التقييمات…</p>
        </SoftCard>
      ) : exams.length === 0 ? (
        <SoftCard>
          <p className="text-[12px] text-[#64748B]">لا توجد تقييمات منشورة متاحة حالياً.</p>
        </SoftCard>
      ) : (
        <div className={cn('grid md:grid-cols-2 xl:grid-cols-3', gridGapClassName)}>
          {exams.map((exam) => (
            <Link
              key={exam.id}
              to={`/candidate/assessments/${exam.id}`}
              className="block h-full"
            >
              <SoftCard className="flex h-full flex-col gap-3 transition hover:border-[#D6DEE8]">
                <div className="flex items-start justify-between gap-2">
                  <StatusPill>{exam.statusLabel}</StatusPill>
                  <ChevronIcon className="size-3.5 text-[#CBD5E1]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-[15px] font-bold leading-6 text-[#0F172A]">{exam.title}</h2>
                  <p className="mt-1.5 text-[12px] leading-5 text-[#64748B]">{exam.description}</p>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <MetaChip icon={ClockIcon} label={`${exam.durationMinutes} دقيقة`} />
                  <MetaChip label={`${exam.questionsCount} أسئلة`} />
                  <MetaChip label={`الصعوبة ${exam.difficulty}`} />
                </div>
              </SoftCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function MetaChip({ icon: Icon, label }) {
  return (
    <div className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] px-1.5 py-1.5 text-[10.5px] font-semibold text-[#475569]">
      {Icon ? <Icon className="size-3 text-[#94A3B8]" /> : null}
      <span>{label}</span>
    </div>
  )
}
