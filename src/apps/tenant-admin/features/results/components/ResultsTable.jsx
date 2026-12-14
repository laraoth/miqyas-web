import { cn } from '@/common/utils/cn.js'
import { formatScore } from '../constants/resultsData.js'
import PublicationStatusBadge from './PublicationStatusBadge.jsx'
import ResultActionsMenu from './ResultActionsMenu.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح' },
  { key: 'exam', label: 'الاختبار' },
  { key: 'score', label: 'الدرجة' },
  { key: 'examDate', label: 'تاريخ الجلسة' },
  { key: 'status', label: 'حالة النشر' },
  { key: 'publishedAt', label: 'تاريخ النشر' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ResultsTable({
  results,
  onViewDetails,
  onPublish,
  onDownloadCertificate,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[13px] font-semibold leading-5 text-[#334155]',
                    column.className,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    لا توجد نتائج للجلسات المكتملة مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              results.map((result) => (
                <tr key={result.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(result)}
                      className="min-w-0 text-start transition-opacity hover:opacity-80"
                    >
                      <p className="line-clamp-2 text-[13px] font-bold leading-5 text-[#0A192F]">
                        {result.candidateName}
                      </p>
                      <p className="text-[10px] leading-4 text-[#94A3B8]">
                        {result.sessionNumber}
                      </p>
                    </button>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[12px] leading-4 text-[#334155]">
                      {result.examName}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="inline-flex min-w-[28px] items-center justify-center rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold leading-4 text-[#2563EB]">
                      {formatScore(result.scoreAfterPenalties ?? result.finalScore)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[11px] leading-4 text-[#64748B]">
                      {result.submittedAt ?? '—'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <PublicationStatusBadge status={result.publicationStatus} />
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[11px] leading-4 text-[#64748B]">
                      {result.publishedAt ?? '—'}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <ResultActionsMenu
                      result={result}
                      onViewDetails={onViewDetails}
                      onPublish={onPublish}
                      onDownloadCertificate={onDownloadCertificate}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
