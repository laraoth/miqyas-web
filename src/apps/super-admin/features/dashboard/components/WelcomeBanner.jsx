import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import WelcomeBannerGraphic from './WelcomeBannerGraphic.jsx'

function PlusIcon({ className }) {
  return (
    <svg
      className={className}
      width="10"
      height="12"
      viewBox="0 0 14 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.25 0h1.5v6.25H14v1.5H7.75V14h-1.5V7.75H0v-1.5h6.25V0z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function WelcomeBanner({ className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'relative isolate flex w-full flex-col items-stretch justify-between',
        'gap-3 overflow-hidden rounded-lg bg-[#0A192F] px-[16px] py-[12px]',
        'shadow-[0_8px_12px_-4px_rgba(10,25,47,0.07),0_3px_5px_-3px_rgba(10,25,47,0.06)]',
        'lg:flex-row lg:items-center lg:gap-8',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -start-12 -top-12 size-24 rounded-full bg-[rgba(20,184,166,0.1)] blur-[24px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 -end-12 size-36 rounded-full bg-[rgba(59,130,246,0.1)] blur-[32px]"
        aria-hidden="true"
      />

      <div className="relative z-[3] flex w-full max-w-[420px] shrink-0 flex-col items-start gap-1.5 text-start">
        <h2 className="text-[16px] font-bold leading-5 tracking-[-0.01em] text-white">
          أهلاً بك مجدداً، المسؤول العام
        </h2>

        <p className="max-w-[400px] text-[12px] font-normal leading-[18px] tracking-[-0.02em] text-[#CBD5E1]">
          لديك تحكم كامل في محرك التقييم للمؤسسات. يمكنك إدارة المنظمات، مراقبة
          صحة النظام، وتتبع الأنشطة البرمجية بكل سهولة.
        </p>

        <Link
          to="/super-admin/organizations"
          className={cn(
            'mt-0.5 inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#14B8A6] px-3 py-1',
            'text-[12px] font-bold leading-4 tracking-[-0.02em] text-white',
            'transition-colors duration-base hover:bg-[#0D9488]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A192F]',
          )}
        >
          <span>إنشاء منظمة جديدة</span>
          <PlusIcon className="shrink-0 text-white" />
        </Link>
      </div>

      <div className="relative z-0 hidden h-16 w-full max-w-[120px] shrink-0 items-center justify-center opacity-20 lg:flex">
        <WelcomeBannerGraphic className="h-full w-full" />
      </div>
    </section>
  )
}
