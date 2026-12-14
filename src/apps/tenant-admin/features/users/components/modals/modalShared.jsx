import { cn } from '@/common/utils/cn.js'
import { ChevronDownIcon, CloseIcon } from '../icons.jsx'

export const MODAL_CLASS_NAME =
  'max-w-[540px] overflow-hidden rounded-xl border-[#E2E8F0] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]'

export const CONFIRM_MODAL_CLASS_NAME =
  'max-w-[440px] overflow-hidden rounded-xl border-[#E2E8F0] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]'

export const fieldShellClassName =
  'flex h-4 items-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20'

export const inputClassName =
  'min-w-0 flex-1 bg-transparent px-1.5 text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF] focus:outline-none'

export const textareaClassName =
  'min-h-[72px] w-full resize-none rounded-lg border border-[#E2E8F0] bg-white px-1.5 py-1 text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF] focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20'

export const primaryButtonClassName = cn(
  'inline-flex h-4 items-center gap-1 rounded-lg bg-[#14B8A6] px-2',
  'text-[13px] font-semibold leading-5 text-white',
  'shadow-[0px_4px_6px_-1px_rgba(20,184,166,0.2),0px_2px_4px_-2px_rgba(20,184,166,0.2)]',
  'transition-colors hover:bg-[#0D9488]',
)

export const secondaryButtonClassName = cn(
  'inline-flex h-4 items-center rounded-lg border border-[#E2E8F0] bg-white px-2',
  'text-[13px] font-medium leading-5 text-[#0A192F]',
  'transition-colors hover:bg-[#F8FAFC]',
)

export const dangerButtonClassName = cn(
  'inline-flex h-4 items-center rounded-lg bg-[#EF4444] px-2',
  'text-[13px] font-semibold leading-5 text-white',
  'shadow-[0px_4px_6px_-1px_rgba(239,68,68,0.2),0px_2px_4px_-2px_rgba(239,68,68,0.2)]',
  'transition-colors hover:bg-[#DC2626]',
)

export function FieldLabel({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-0.5 block text-[13px] font-medium leading-4 text-[#0A192F]">
      {children}
      {required ? <span className="text-[#EF4444]"> *</span> : null}
    </label>
  )
}

export function FieldIcon({ icon: Icon }) {
  return (
    <span className="flex w-[34px] shrink-0 items-center justify-center text-[#94A3B8]">
      <Icon />
    </span>
  )
}

export function TextField({ id, icon: Icon, dir = 'rtl', className, ...props }) {
  const isRtl = dir === 'rtl'
  const icon = Icon ? <FieldIcon icon={Icon} /> : null

  return (
    <div dir={dir} className={fieldShellClassName}>
      {isRtl ? icon : null}
      <input id={id} className={cn(inputClassName, className)} dir={dir} {...props} />
      {!isRtl ? icon : null}
    </div>
  )
}

export function SelectField({ id, icon: Icon, children, className, ...props }) {
  return (
    <div dir="rtl" className={fieldShellClassName}>
      {Icon ? <FieldIcon icon={Icon} /> : null}
      <select
        id={id}
        className={cn(inputClassName, 'appearance-none', className)}
        dir="rtl"
        {...props}
      >
        {children}
      </select>
      <span className="flex w-[28px] shrink-0 items-center justify-center text-[#94A3B8]">
        <ChevronDownIcon />
      </span>
    </div>
  )
}

export function TextAreaField({ id, ...props }) {
  return <textarea id={id} className={textareaClassName} dir="rtl" {...props} />
}

export function ModalHeader({ icon: Icon, title, description, onClose }) {
  return (
    <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-2.5 py-1.5">
      <div className="flex items-center gap-2">
        {Icon ? (
          <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
            <Icon className="scale-90 text-[#14B8A6]" />
          </span>
        ) : null}
        <div className="flex min-w-0 flex-col items-start">
          <h2 className="text-[15px] font-bold leading-5 text-[#0A192F]">{title}</h2>
          {description ? (
            <p className="text-[12px] leading-4 text-[#64748B]">{description}</p>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
        aria-label="إغلاق"
      >
        <CloseIcon className="scale-90" />
      </button>
    </div>
  )
}

export function ModalFooter({ children }) {
  return (
    <div className="flex items-center justify-start gap-2 border-t border-[#E2E8F0] px-2.5 py-1.5">
      {children}
    </div>
  )
}
