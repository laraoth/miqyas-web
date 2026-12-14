import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { BanIcon, CheckCircleIcon, CloseIcon } from '../icons.jsx'

const MODAL_CLASS =
  '!max-w-[400px] !rounded-xl !border !border-[#E2E8F0] !bg-white !p-0 !shadow-[0px_4px_6px_rgba(0,0,0,0.05)]'

function ConfirmShell({
  isOpen,
  onClose,
  icon: Icon,
  iconClassName,
  title,
  description,
  organizationName,
  confirmLabel,
  confirmingLabel,
  confirmClassName,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.()
    } catch {
      // Parent surfaces error.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      size="sm"
      className={MODAL_CLASS}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'inline-flex size-7 items-center justify-center rounded-lg',
                iconClassName,
              )}
            >
              <Icon className="size-3.5" />
            </span>
            <h2 className="text-[14px] font-bold text-[#0A192F]">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg p-1 text-[#94A3B8] hover:bg-[#F8FAFC] hover:text-[#64748B]"
            aria-label="إغلاق"
          >
            <CloseIcon className="size-3.5" />
          </button>
        </div>

        <div className="px-3 py-3">
          <p className="text-[13px] leading-5 text-[#64748B]">{description}</p>
          {organizationName ? (
            <p className="mt-1 text-[13px] font-semibold text-[#0A192F]">{organizationName}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#E2E8F0] px-3 py-2.5">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={cn(
              'rounded-xl px-3 py-1.5 text-[12px] font-semibold text-white disabled:opacity-60',
              confirmClassName,
            )}
          >
            {isSubmitting ? confirmingLabel : confirmLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
          >
            إلغاء
          </button>
        </div>
      </div>
    </Modal>
  )
}

export function SuspendOrganizationConfirmModal({
  isOpen,
  onClose,
  organization,
  onConfirm,
  isSubmitting = false,
}) {
  return (
    <ConfirmShell
      isOpen={isOpen}
      onClose={onClose}
      icon={BanIcon}
      iconClassName="bg-[#FEF2F2] text-[#DC2626]"
      title="تعليق المنظمة"
      description="سيتم إيقاف وصول مستخدمي هذه المنظمة للمنصة بدون حذف بياناتها. هل تريد المتابعة؟"
      organizationName={organization?.name}
      confirmLabel="تعليق المنظمة"
      confirmingLabel="جاري التعليق..."
      confirmClassName="bg-[#DC2626] hover:bg-[#B91C1C]"
      onConfirm={onConfirm}
      isSubmitting={isSubmitting}
    />
  )
}

export function ReactivateOrganizationConfirmModal({
  isOpen,
  onClose,
  organization,
  onConfirm,
  isSubmitting = false,
}) {
  return (
    <ConfirmShell
      isOpen={isOpen}
      onClose={onClose}
      icon={CheckCircleIcon}
      iconClassName="bg-[#ECFDF5] text-[#059669]"
      title="إعادة تفعيل المنظمة"
      description="سيتم إعادة تفعيل المنظمة والسماح لمستخدميها بالدخول مجدداً. هل تريد المتابعة؟"
      organizationName={organization?.name}
      confirmLabel="إعادة التفعيل"
      confirmingLabel="جاري التفعيل..."
      confirmClassName="bg-[#059669] hover:bg-[#047857]"
      onConfirm={onConfirm}
      isSubmitting={isSubmitting}
    />
  )
}
