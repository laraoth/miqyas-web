import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { ORGANIZATION_TYPE_OPTIONS } from '../constants/organizationTypes.js'
import {
  BuildingIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CloseIcon,
  MailIcon,
  PhoneIcon,
  SaveIcon,
} from './icons.jsx'

const fieldShellClassName =
  'flex h-4 items-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20'

const inputClassName =
  'min-w-0 flex-1 bg-transparent px-1.5 text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF] focus:outline-none'

function getInitialForm(organization) {
  if (!organization) {
    return {
      name: '',
      type: 'enterprise',
      status: 'active',
      email: '',
      phone: '',
      subdomain: '',
    }
  }

  return {
    name: organization.name ?? organization.tradeName ?? '',
    type: organization.organizationTypeValue ?? 'enterprise',
    status: organization.status === 'suspended' ? 'suspended' : organization.status ?? 'active',
    email: organization.email ?? '',
    phone: organization.phone ?? '',
    subdomain: organization.subdomainSlug ?? '',
  }
}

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
      <input id={id} className={cn(inputClassName, className)} dir={dir} {...props} />
      {!isRtl ? icon : null}
    </div>
  )
}

function SelectField({ id, children, className, ...props }) {
  return (
    <div dir="rtl" className={fieldShellClassName}>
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

function StatusToggle({ value, onChange }) {
  return (
    <div className="flex h-4 items-center gap-0.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
      <button
        type="button"
        onClick={() => onChange('suspended')}
        className={cn(
          'flex h-full flex-1 items-center justify-center rounded-md px-1.5 text-[12px] font-medium leading-4',
          value === 'suspended'
            ? 'bg-white text-[#0D9488] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
            : 'text-[#64748B]',
        )}
      >
        موقوف
      </button>
      <button
        type="button"
        onClick={() => onChange('active')}
        className={cn(
          'flex h-full flex-1 items-center justify-center gap-0.5 rounded-md px-1.5 text-[12px] leading-4',
          value === 'active'
            ? 'bg-white font-semibold text-[#0D9488] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
            : 'font-medium text-[#64748B]',
        )}
      >
        {value === 'active' ? <CheckCircleIcon className="scale-75 text-[#0D9488]" /> : null}
        نشط
      </button>
    </div>
  )
}

export default function EditOrganizationModal({
  isOpen,
  onClose,
  organization,
  onSubmit,
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const [form, setForm] = useState(() => getInitialForm(organization))

  useEffect(() => {
    if (isOpen && organization) {
      setForm(getInitialForm(organization))
    }
  }, [isOpen, organization])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(form)
      onClose()
    } catch {
      // Parent handles apiError state.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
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
              <h2 className="text-[15px] font-bold leading-5 text-[#0A192F]">تعديل المنظمة</h2>
              <p className="text-[12px] leading-4 text-[#64748B]">
                تحديث معلومات المنظمة وإعدادات الهوية
              </p>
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

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {apiError ? (
            <div className="mx-2.5 mt-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {apiError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-x-2 gap-y-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div className="md:col-span-2">
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم المنظمة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={BuildingIcon}
                value={form.name}
                onChange={updateField('name')}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-status`}>الحالة</FieldLabel>
              <StatusToggle
                value={form.status}
                onChange={(status) => setForm((current) => ({ ...current, status }))}
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-type`} required>
                نوع المنظمة
              </FieldLabel>
              <SelectField
                id={`${formId}-type`}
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
              <FieldLabel htmlFor={`${formId}-email`} required>
                البريد الإلكتروني للتواصل
              </FieldLabel>
              <TextField
                id={`${formId}-email`}
                icon={MailIcon}
                type="email"
                value={form.email}
                onChange={updateField('email')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-phone`}>رقم الهاتف</FieldLabel>
              <TextField
                id={`${formId}-phone`}
                icon={PhoneIcon}
                type="tel"
                value={form.phone}
                onChange={updateField('phone')}
                dir="ltr"
                className="text-start"
              />
            </div>

            <div className="md:col-span-2">
              <FieldLabel htmlFor={`${formId}-subdomain`} required>
                النطاق (Domain)
              </FieldLabel>
              <div
                dir="ltr"
                className="flex h-4 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20"
              >
                <input
                  id={`${formId}-subdomain`}
                  value={form.subdomain}
                  onChange={updateField('subdomain')}
                  dir="ltr"
                  placeholder="alpha-engine"
                  className="min-w-0 flex-1 bg-transparent px-1.5 text-[13px] font-semibold leading-5 text-[#0D9488] focus:outline-none"
                  required
                />
                <span className="flex shrink-0 items-center border-s border-[#E2E8F0] bg-[#F8FAFC] px-1.5 text-[11px] leading-4 text-[#64748B]">
                  .localhost
                </span>
              </div>
            </div>
          </div>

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
              <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
              <SaveIcon className="scale-90 text-white" />
            </button>
            <button
              type="button"
              onClick={onClose}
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
