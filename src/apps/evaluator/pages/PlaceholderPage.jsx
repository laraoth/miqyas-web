import { useLocation } from 'react-router-dom'
import { resolveEvaluatorPageTitle } from '../constants/navItems.js'

export default function PlaceholderPage() {
  const location = useLocation()
  const title = resolveEvaluatorPageTitle(location.pathname)

  return (
    <div className="flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <h2 className="text-[15px] font-bold leading-5 text-ink-primary">{title}</h2>
        <p className="mt-2 text-[13px] leading-5 text-tertiary-500">
          هذه الصفحة قيد الإنشاء — سيتم بناء المحتوى لاحقاً.
        </p>
      </div>
    </div>
  )
}
