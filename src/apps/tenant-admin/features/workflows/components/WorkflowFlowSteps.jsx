import { cn } from '@/common/utils/cn.js'
import { getActionLabel, getTriggerLabel } from '../constants/workflowsData.js'
import { ArrowDownIcon } from './icons.jsx'

function FlowStep({ label, variant = 'action' }) {
  return (
    <div
      className={cn(
        'w-full rounded-xl border px-2 py-1.5 text-center text-[12px] font-semibold leading-4',
        variant === 'trigger'
          ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]'
          : 'border-[#E2E8F0] bg-white text-[#334155]',
      )}
    >
      {label}
    </div>
  )
}

function FlowConnector() {
  return (
    <div className="flex justify-center py-0.5 text-[#94A3B8]" aria-hidden="true">
      <ArrowDownIcon />
    </div>
  )
}

export default function WorkflowFlowSteps({ trigger, actions, className }) {
  return (
    <div dir="rtl" className={cn('flex flex-col', className)}>
      <FlowStep label={getTriggerLabel(trigger)} variant="trigger" />
      {actions.map((action) => (
        <div key={action}>
          <FlowConnector />
          <FlowStep label={getActionLabel(action)} />
        </div>
      ))}
    </div>
  )
}
