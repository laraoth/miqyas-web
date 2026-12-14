import { cn } from '@/common/utils/cn.js'
import { WIZARD_STEPS } from '../../constants/examsData.js'

export default function ExamWizardStepIndicator({ currentStep, className }) {
  return (
    <div
      dir="rtl"
      className={cn('flex items-center gap-1 overflow-x-auto pb-1', className)}
      aria-label="خطوات إنشاء الاختبار"
    >
      {WIZARD_STEPS.map((step, index) => {
        const isActive = currentStep === step.key
        const isCompleted = currentStep > step.key

        return (
          <div key={step.key} className="flex min-w-0 flex-1 items-center gap-1">
            <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
              <span
                className={cn(
                  'flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                  isActive
                    ? 'bg-[#14B8A6] text-white shadow-[0px_2px_4px_rgba(20,184,166,0.3)]'
                    : isCompleted
                      ? 'bg-[#D1FAE5] text-[#047857]'
                      : 'bg-[#F1F5F9] text-[#64748B]',
                )}
              >
                {step.key}
              </span>
              <span
                className={cn(
                  'truncate text-center text-[9px] font-medium leading-3.5',
                  isActive ? 'text-[#14B8A6]' : 'text-[#94A3B8]',
                )}
              >
                {step.label}
              </span>
            </div>

            {index < WIZARD_STEPS.length - 1 ? (
              <span
                className={cn(
                  'mb-3 h-px min-w-[12px] flex-1',
                  isCompleted ? 'bg-[#14B8A6]' : 'bg-[#E2E8F0]',
                )}
                aria-hidden="true"
              />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
