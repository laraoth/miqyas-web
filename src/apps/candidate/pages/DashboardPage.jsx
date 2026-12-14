import { Link } from 'react-router-dom'
import { ChartIcon, CheckIcon, ClockIcon, LockIcon } from '../components/icons.jsx'
import {
  PageHeader,
  PrimaryButton,
  SectionLabel,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { useCandidateExams } from '../features/exams/hooks/useCandidateExams.js'
import { cn } from '@/common/utils/cn.js'

export default function DashboardPage() {
  const { exams, isLoading, error, refetch } = useCandidateExams()
  const featuredExam = exams[0] ?? null

  return (
    <div>
      <PageHeader
        title="مخزون التقييمات"
        description="راجع متطلباتك الحالية وسجل أدائك."
        actions={
          <Link to="/candidate/assessments">
            <PrimaryButton tone="black" className="sm:min-w-0">
              <ClockIcon className="size-3.5" />
              عرض كل التقييمات المتاحة
            </PrimaryButton>
          </Link>
        }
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

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <section className="lg:col-span-4">
          <SectionLabel icon={ChartIcon}>تحليلات الأداء</SectionLabel>
          <div className={cn('grid sm:grid-cols-2 lg:grid-cols-1', gridGapClassName)}>
            <SoftCard className="flex items-start gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]">
                <CheckIcon className="size-4" />
              </span>
              <div>
                <p className="text-[22px] font-bold leading-none text-[#0F172A]">
                  {isLoading ? '…' : exams.length}
                </p>
                <p className="mt-1 text-[12px] font-semibold">التقييمات المتاحة</p>
                <p className="text-[10.5px] text-[#94A3B8]">امتحانات منشورة يمكنك البدء بها</p>
              </div>
            </SoftCard>
            <SoftCard className="flex items-start gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#F0FDFA] text-[12px] font-bold text-[#0F766E]">
                %
              </span>
              <div>
                <p className="text-[22px] font-bold leading-none text-[#0F172A]">—</p>
                <p className="mt-1 text-[12px] font-semibold">متوسط الدرجات</p>
                <p className="text-[10.5px] text-[#94A3B8]">يظهر بعد ربط نتائج الجلسات</p>
              </div>
            </SoftCard>
          </div>
        </section>

        <section className="lg:col-span-8">
          <SectionLabel>التقييمات النشطة</SectionLabel>

          {isLoading ? (
            <SoftCard>
              <p className="text-[12px] text-[#94A3B8]">جاري تحميل التقييمات…</p>
            </SoftCard>
          ) : !featuredExam ? (
            <SoftCard>
              <p className="text-[12px] text-[#64748B]">لا توجد تقييمات منشورة متاحة حالياً.</p>
            </SoftCard>
          ) : (
            <div className={cn('grid', gridGapClassName)}>
              {exams.slice(0, 3).map((exam) => (
                <SoftCard key={exam.id} className="bg-gradient-to-l from-white to-[#F8FBFF]">
                  <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <StatusPill>
                        <LockIcon className="size-3" />
                        {exam.statusLabel}
                      </StatusPill>
                      <div>
                        <h2 className="text-[16px] font-bold leading-6 text-[#0F172A]">
                          {exam.title}
                        </h2>
                        <div className="mt-2 flex items-center gap-1.5 text-[12px] text-[#64748B]">
                          <span>المدة</span>
                          <span className="font-semibold text-[#0F172A]">
                            {exam.durationMinutes} دقيقة
                          </span>
                        </div>
                        <div className="mt-2.5 h-1 max-w-sm rounded-full bg-[#E8EDF2]" />
                      </div>
                    </div>
                    <Link to={`/candidate/assessments/${exam.id}`} className="shrink-0">
                      <PrimaryButton className="w-full lg:w-auto">عرض المزيد</PrimaryButton>
                    </Link>
                  </div>
                </SoftCard>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
