import { cn } from '@/common/utils/cn.js'
import { PlusIcon, UploadIcon } from './icons.jsx'

export default function QuestionsPageHeader({
  onCreateQuestion,
  onBulkImport,
  className,
}) {
  return (
    <header
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">الأسئلة</h1>
        <p className="text-[13px] leading-5 text-[#64748B]">
          إدارة بنك الأسئلة، الاعتماد، الربط بالكفاءات، والاستيراد الجماعي.
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onBulkImport}
          className={cn(
            'inline-flex h-5 items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-3',
            'text-[13px] font-semibold leading-5 text-[#334155]',
            'transition-colors duration-base hover:bg-[#F8FAFC]',
          )}
        >
          <span>استيراد CSV</span>
          <UploadIcon className="shrink-0" />
        </button>

        <button
          type="button"
          onClick={onCreateQuestion}
          className={cn(
            'inline-flex h-5 items-center gap-1.5 rounded-2xl bg-[#14B8A6] px-3',
            'text-[13px] font-semibold leading-5 text-white',
            'shadow-[0_10px_15px_-3px_rgba(20,184,166,0.2),0_4px_6px_-4px_rgba(20,184,166,0.2)]',
            'transition-colors duration-base hover:bg-[#0D9488]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
          )}
        >
          <span>إضافة سؤال جديد</span>
          <PlusIcon className="shrink-0 text-white" />
        </button>
      </div>
    </header>
  )
}
