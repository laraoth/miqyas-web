import { useState } from 'react'
import { MOCK_ANALYTICS, MOCK_CANDIDATE } from '../constants/candidateMockData.js'
import { ChartIcon, LockIcon, SparkleIcon } from '../components/icons.jsx'
import {
  downloadSessionCertificate,
  useCandidateCertificates,
} from '@/apps/tenant-admin/features/certificates/index.js'
import {
  getApiErrorMessage,
  getCertificateStatusLabel,
} from '@/apps/tenant-admin/features/certificates/mappers/certificateMapper.js'
import {
  CardTitle,
  PageHeader,
  PrimaryButton,
  ProgressBar,
  SoftCard,
  StatusPill,
  gridGapClassName,
} from '../components/ui.jsx'
import { cn } from '@/common/utils/cn.js'

export default function AnalyticsPage() {
  const points = MOCK_ANALYTICS.competencies
  const { certificates, isLoading, error, refetch } = useCandidateCertificates()
  const [downloadError, setDownloadError] = useState('')
  const [downloadingId, setDownloadingId] = useState('')

  const handleDownload = async (certificate) => {
    if (!certificate?.sessionId) {
      setDownloadError('هذه الشهادة بلا معرّف جلسة. حمّليها من صفحة نتيجة الامتحان.')
      return
    }

    setDownloadError('')
    setDownloadingId(certificate.id || certificate.sessionId)
    try {
      await downloadSessionCertificate(certificate.sessionId)
    } catch (requestError) {
      setDownloadError(getApiErrorMessage(requestError, 'تعذر تحميل الشهادة.'))
    } finally {
      setDownloadingId('')
    }
  }

  return (
    <div>
      <PageHeader
        title="تحليلات أداء المرشح"
        description={`الملف المؤسسي للمرشح رقم: ${MOCK_CANDIDATE.id}`}
      />

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <SoftCard className="space-y-3.5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#475569]">
              مصفوفة مجالات الكفاءة
            </p>
            <StatusPill>ملف آمن</StatusPill>
          </div>

          <div className="grid items-center gap-4 md:grid-cols-2">
            <RadarChart
              values={points.map((item) => item.value)}
              labels={points.map((item) => item.short)}
            />
            <div className="space-y-2.5">
              {points.map((item) => (
                <div key={item.key}>
                  <div className="mb-1 flex items-center justify-between text-[12px]">
                    <span className="font-semibold">{item.label}</span>
                    <span
                      className={cn(
                        'font-bold',
                        item.value < 50 ? 'text-[#DC2626]' : 'text-[#0D9488]',
                      )}
                    >
                      {item.value}%
                    </span>
                  </div>
                  <ProgressBar
                    value={item.value}
                    barClassName={item.value < 50 ? 'bg-[#DC2626]' : 'bg-[#475569]'}
                  />
                </div>
              ))}
            </div>
          </div>
        </SoftCard>

        <div className={cn('flex flex-col lg:col-span-5', gridGapClassName)}>
          <SoftCard>
            <div className="flex items-center gap-2">
              <ChartIcon className="size-3.5 text-[#14B8A6]" />
              <div>
                <CardTitle>المقارنة التاريخية</CardTitle>
                <p className="text-[10px] text-[#94A3B8]">مقارنة مع متوسط المجموعة</p>
              </div>
            </div>
          </SoftCard>

          <SoftCard>
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-[#14B8A6] text-white">
                <SparkleIcon className="size-3.5" />
              </span>
              <div>
                <CardTitle>توصية الذكاء الاصطناعي</CardTitle>
                <p className="text-[10px] text-[#94A3B8]">مسار وظيفي تنبؤي</p>
              </div>
            </div>
            <p className="text-[12px] leading-5 text-[#475569]">
              يُظهر المرشح تبايناً عالياً في{' '}
              <span className="font-bold text-[#DC2626]">الإشراف الاستراتيجي</span> لكنه يتفوق في{' '}
              <span className="font-bold text-[#0D9488]">إدارة المخاطر</span>. يُوصى بوضعه في أدوار
              التدقيق الداخلي أو قيادة الامتثال.
            </p>
            <button type="button" className="mt-2 text-[11px] font-bold text-[#0F172A]">
              عرض التقرير الكامل ←
            </button>
          </SoftCard>
        </div>

        <div className="rounded-xl bg-[#0F172A] p-4 text-white lg:col-span-7">
          <div className="mb-3 flex items-center gap-1.5">
            <LockIcon className="size-3.5 text-[#5EEAD4]" />
            <h2 className="text-[13px] font-bold">الاعتمادات المكتسبة</h2>
          </div>
          {error ? (
            <p className="mb-2 text-[12px] text-[#FECACA]">{error}</p>
          ) : null}
          {downloadError ? (
            <p className="mb-2 text-[12px] text-[#FECACA]">{downloadError}</p>
          ) : null}
          {isLoading ? (
            <p className="text-[12px] text-[#94A3B8]">جاري تحميل الشهادات…</p>
          ) : certificates.length === 0 ? (
            <p className="text-[12px] text-[#94A3B8]">
              لا توجد شهادات بعد. تظهر هنا بعد نشر نتيجتك.
            </p>
          ) : (
            <div className={cn('grid sm:grid-cols-3', gridGapClassName)}>
              {certificates.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5"
                >
                  <p className="text-[12.5px] font-semibold">{item.examName}</p>
                  <p className="font-mono text-[10px] text-[#5EEAD4]" dir="ltr">
                    {item.code}
                  </p>
                  <p className="text-[10px] text-[#94A3B8]">
                    {getCertificateStatusLabel(item.status)} — {item.issuedAt}
                  </p>
                  {item.sessionId ? (
                    <button
                      type="button"
                      className="mt-1.5 text-[11px] font-semibold text-[#5EEAD4]"
                      onClick={() => handleDownload(item)}
                      disabled={Boolean(downloadingId)}
                    >
                      {downloadingId === (item.id || item.sessionId)
                        ? 'جاري التحميل...'
                        : 'تحميل PDF'}
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          )}
          <PrimaryButton className="mt-3" type="button" onClick={refetch}>
            تحديث الشهادات
          </PrimaryButton>
        </div>

        <SoftCard className="lg:col-span-5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#94A3B8]">
            حالة التقييم
          </p>
          <div className="mt-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold">
              <span className="size-1.5 rounded-full bg-[#14B8A6]" />
              جلسة نشطة
            </div>
            <StatusPill tone="muted">متزامن</StatusPill>
          </div>
          <ProgressBar value={82} className="mt-2.5" barClassName="bg-[#0F172A]" />
          <div className="mt-2.5 rounded-lg bg-[#F8FAFC] px-2.5 py-2 text-[11px] leading-5 text-[#64748B]">
            يتم إنشاء ملف تعريف الكفاءة من ١٤ وحدة تقييم متميزة وبيانات مرجعية تمت مراجعتها من قبل
            الزملاء.
          </div>
        </SoftCard>
      </div>
    </div>
  )
}

function RadarChart({ values, labels }) {
  const size = 200
  const center = size / 2
  const radius = 68
  const levels = [0.25, 0.5, 0.75, 1]

  const pointAt = (index, ratio) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / values.length
    return {
      x: center + Math.cos(angle) * radius * ratio,
      y: center + Math.sin(angle) * radius * ratio,
    }
  }

  const polygon = values
    .map((value, index) => {
      const point = pointAt(index, value / 100)
      return `${point.x},${point.y}`
    })
    .join(' ')

  return (
    <div className="mx-auto w-full max-w-[220px]">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full">
        {levels.map((level) => (
          <polygon
            key={level}
            points={values
              .map((_, index) => {
                const point = pointAt(index, level)
                return `${point.x},${point.y}`
              })
              .join(' ')}
            fill="none"
            stroke="#E8EDF2"
            strokeWidth="1"
          />
        ))}
        <polygon
          points={polygon}
          fill="rgba(45,212,191,0.22)"
          stroke="#0F766E"
          strokeWidth="2"
        />
        {labels.map((label, index) => {
          const point = pointAt(index, 1.28)
          return (
            <text
              key={label}
              x={point.x}
              y={point.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#64748B] text-[8px] font-bold"
            >
              {label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
