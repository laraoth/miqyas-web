import { cn } from '@/common/utils/cn.js'
import { getEnrollmentStatusLabel } from '../constants/examConstants.js'

const STATUS_STYLES = {
  active: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  completed: { bg: 'bg-[#EFF6FF]', text: 'text-[#2563EB]' },
  pending: { bg: 'bg-[#FFF7ED]', text: 'text-[#C2410C]' },
  cancelled: { bg: 'bg-[#F1F5F9]', text: 'text-[#64748B]' },
  expired: { bg: 'bg-[#FEE2E2]', text: 'text-[#B91C1C]' },
}

export default function EnrollmentStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? { bg: 'bg-[#F1F5F9]', text: 'text-[#64748B]' }

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {getEnrollmentStatusLabel(status)}
    </span>
  )
}
