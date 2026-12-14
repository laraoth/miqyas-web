import { cn } from '@/common/utils/cn.js'

export default function DashboardPanel({ className, children, ...props }) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
