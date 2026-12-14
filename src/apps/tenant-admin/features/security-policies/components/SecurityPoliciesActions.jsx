import { cn } from '@/common/utils/cn.js'
import {
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../users/components/modals/modalShared.jsx'
import { SaveIcon } from './icons.jsx'

export default function SecurityPoliciesActions({
  onSave,
  onCancel,
  hasChanges,
  isSubmitting = false,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-wrap items-center justify-start gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-3 py-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <button
        type="button"
        onClick={onSave}
        disabled={!hasChanges || isSubmitting}
        className={cn(
          primaryButtonClassName,
          'h-5 px-3 disabled:cursor-not-allowed disabled:opacity-50',
        )}
      >
        <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
        <SaveIcon className="shrink-0 text-white" />
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={!hasChanges || isSubmitting}
        className={cn(
          secondaryButtonClassName,
          'h-5 px-3 disabled:cursor-not-allowed disabled:opacity-50',
        )}
      >
        إلغاء
      </button>
      {hasChanges ? (
        <p className="text-[11px] leading-4 text-[#64748B]">لديك تغييرات غير محفوظة</p>
      ) : null}
    </div>
  )
}
