import { useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  ORGANIZATION_STATUS_OPTIONS,
  ORGANIZATION_TYPE_OPTIONS,
} from '../constants/organizationTypes.js'
import {
  BuildingIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CloseIcon,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
  PlusIcon,
  TagIcon,
} from './icons.jsx'

const INITIAL_FORM = {
  name: '',
  subdomain: '',
  email: '',
  phone: '',
  type: 'enterprise',
  status: 'active',
  sendCredentials: true,
}

const fieldShellClassName =
  'flex h-4 items-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20'

const inputClassName =
  'min-w-0 flex-1 bg-transparent px-1.5 text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF] focus:outline-none'

function FieldLabel({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-0.5 block text-[13px] font-medium leading-4 text-[#0A192F]">
      {children}
      {required ? <span className="text-[#EF4444]"> *</span> : null}
    </label>
  )
}

function FieldIcon({ icon: Icon }) {
  return (
    <span className="flex w-[34px] shrink-0 items-center justify-center text-[#94A3B8]">
      <Icon />
    </span>
  )
}

function TextField({ id, icon: Icon, dir = 'rtl', className, ...props }) {
  const isRtl = dir === 'rtl'
  const icon = Icon ? <FieldIcon icon={Icon} /> : null

  return (
    <div dir={dir} className={fieldShellClassName}>
      {isRtl ? icon : null}
      <input
        id={id}
        className={cn(inputClassName, className)}
        dir={dir}
        {...props}
      />
      {!isRtl ? icon : null}
    </div>
  )
}

function SelectField({ id, icon: Icon, children, className, ...props }) {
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

export default function CreateOrganizationModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)

  const updateField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(form)
      setForm(INITIAL_FORM)
    } catch {
      // Parent handles apiError state.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className="max-w-[540px] overflow-hidden rounded-xl border-[#E2E8F0] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]"
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-2.5 py-1.5">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <BuildingIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 className="text-[15px] font-bold leading-5 text-[#0A192F]">
                إنشاء منظمة جديدة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">
                تسجيل منظمة جديدة على المنصة للبدء في إدارة التقييمات.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
            aria-label="إغلاق"
          >
            <CloseIcon className="scale-90" />
          </button>
        </div>

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {apiError ? (
            <div className="mx-2.5 mt-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {apiError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-x-2 gap-y-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم المنظمة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={BuildingIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: شركة الحلول المتقدمة"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-subdomain`} required>
                النطاق (Domain)
              </FieldLabel>
              <div className="flex h-4 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20">
                <div dir="ltr" className="flex min-w-0 flex-1 items-center">
                  <input
                    id={`${formId}-subdomain`}
                    value={form.subdomain}
                    onChange={updateField('subdomain')}
                    placeholder="alpha-engine"
                    className={cn(inputClassName, 'px-2')}
                    required
                  />
                  <FieldIcon icon={GlobeIcon} />
                </div>
                <span className="flex shrink-0 items-center border-s border-[#E2E8F0] bg-[#F8FAFC] px-1.5 text-[12px] leading-4 text-[#64748B]">
                  .localhost
                </span>
              </div>
              <p className="mt-0.5 text-[10px] leading-[14px] text-[#64748B]">
                مثال: alpha-engine → alpha-engine.localhost
              </p>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-email`} required>
                البريد الإلكتروني للتواصل
              </FieldLabel>
              <TextField
                id={`${formId}-email`}
                icon={MailIcon}
                type="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="contact@organization.com"
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-phone`}>رقم الهاتف للتواصل</FieldLabel>
              <TextField
                id={`${formId}-phone`}
                icon={PhoneIcon}
                type="tel"
                value={form.phone}
                onChange={updateField('phone')}
                placeholder="+966 5X XXX XXXX"
                dir="ltr"
                className="text-start"
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-type`} required>
                نوع المنظمة
              </FieldLabel>
              <SelectField
                id={`${formId}-type`}
                icon={TagIcon}
                value={form.type}
                onChange={updateField('type')}
                required
              >
                {ORGANIZATION_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-status`} required>
                الحالة
              </FieldLabel>
              <SelectField
                id={`${formId}-status`}
                icon={CheckCircleIcon}
                value={form.status}
                onChange={updateField('status')}
                required
              >
                {ORGANIZATION_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-1.5 px-2.5 py-1">
            <input
              type="checkbox"
              checked={form.sendCredentials}
              onChange={updateField('sendCredentials')}
              className="mt-0.5 size-2 shrink-0 rounded border-[#E2E8F0] text-[#14B8A6] focus:ring-[#14B8A6]/20"
            />
            <span className="flex flex-col items-start">
              <span className="text-[12px] font-medium leading-4 text-[#0A192F]">
                إرسال بيانات الدخول لبريد المسؤول تلقائياً
              </span>
              <span className="text-[10px] leading-[14px] text-[#64748B]">
                سيتم تفعيلها عند دعم الـ API لهذه الميزة.
              </span>
            </span>
          </label>

          <div className="flex items-center justify-start gap-2 border-t border-[#E2E8F0] px-2.5 py-1.5">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'inline-flex h-4 items-center gap-1 rounded-lg bg-[#14B8A6] px-2',
                'text-[13px] font-semibold leading-5 text-white',
                'shadow-[0px_4px_6px_-1px_rgba(20,184,166,0.2),0px_2px_4px_-2px_rgba(20,184,166,0.2)]',
                'transition-colors hover:bg-[#0D9488] disabled:cursor-not-allowed disabled:opacity-60',
              )}
            >
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء منظمة'}</span>
              <span className="flex size-3 items-center justify-center rounded-full bg-white/20">
                <PlusIcon className="scale-90 text-white" />
              </span>
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className={cn(
                'inline-flex h-4 items-center rounded-lg border border-[#E2E8F0] bg-white px-2',
                'text-[13px] font-medium leading-5 text-[#0A192F]',
                'transition-colors hover:bg-[#F8FAFC] disabled:opacity-60',
              )}
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}
