import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useT } from '@/common/i18n/useT.js'
import BrandLogo from '@/common/brand/BrandLogo.jsx'
import { ChevronIcon, RefreshIcon } from '../components/icons.jsx'

export default function ExamFlowLayout() {
  const t = useT()
  const navigate = useNavigate()

  return (
    <div
      data-app="candidate-exam"
      className="min-h-svh bg-[#F5F7FA] text-[#0F172A]"
    >
      <header className="sticky top-0 z-40 border-b border-[#E8EDF2] bg-white/90 backdrop-blur">
        <div
          className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
          style={{ height: 52 }}
        >
          <Link to="/candidate" className="flex min-w-0 items-center">
            <BrandLogo variant="light" imgClassName="h-7 max-w-[148px]" />
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E8EDF2] bg-white px-2.5 text-[11px] font-semibold text-[#64748B] hover:text-[#0F172A]"
            >
              <ChevronIcon direction="end" className="size-3" />
              {t('nav.back')}
            </button>
            <button
              type="button"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-[#E8EDF2] bg-white text-[#94A3B8]"
              aria-label={t('nav.refresh')}
            >
              <RefreshIcon className="size-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
