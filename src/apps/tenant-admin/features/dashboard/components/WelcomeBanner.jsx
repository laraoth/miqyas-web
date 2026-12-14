import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import WelcomeBannerGraphic from './WelcomeBannerGraphic.jsx'

export default function WelcomeBanner({ greetingName = 'المسؤول', className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'relative isolate flex w-full flex-col items-stretch justify-between gap-3 overflow-hidden',
        'rounded-2xl border border-[#E2E8F0] bg-white p-3',
        'lg:flex-row lg:items-center',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-l from-[#F0FDFA]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-[2] flex min-w-0 flex-1 flex-col items-start gap-2 text-start">
        <h2 className="text-lg font-bold leading-6 tracking-[-0.01em] text-[#0A192F]">
          أهلاً بك مجدداً، {greetingName} 👋
        </h2>

        <p className="max-w-[562px] text-[13px] font-normal leading-5 text-[#64748B]">
          إليك نظرة عامة على المستخدمين والمجموعات والاختبارات في النظام.
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            to="/tenant-admin/test-sessions"
            className={cn(
              'inline-flex h-8 items-center justify-center rounded-xl bg-[#14B8A6] px-3',
              'text-[12px] font-semibold leading-4 text-white',
              'shadow-[0_10px_15px_-3px_rgba(20,184,166,0.2),0_4px_6px_-4px_rgba(20,184,166,0.2)]',
              'transition-colors duration-base hover:bg-[#0D9488]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
            )}
          >
            عرض الجلسات الجارية
          </Link>

          <Link
            to="/tenant-admin/results"
            className={cn(
              'inline-flex h-8 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] px-3',
              'text-[12px] font-semibold leading-4 text-[#0A192F]',
              'transition-colors duration-base hover:bg-[#F1F5F9]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
            )}
          >
            عرض النتائج
          </Link>
        </div>
      </div>

      <div className="relative z-[1] hidden shrink-0 items-center justify-center lg:flex lg:w-[120px]">
        <WelcomeBannerGraphic className="size-[120px]" />
      </div>
    </section>
  )
}
