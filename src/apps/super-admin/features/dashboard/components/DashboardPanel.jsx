import { cn } from '@/common/utils/cn.js'

export default function DashboardPanel({ className, children, ...props }) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-[#F1F5F9] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
