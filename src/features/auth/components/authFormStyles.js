import { cn } from '@/common/utils/cn.js'

export const authCardClassName = cn(
  'h-auto w-full max-w-[420px] shrink-0 rounded-xl bg-bg-surface px-7 py-6',
  'shadow-[0_4px_24px_rgba(10,25,47,0.10),0_1px_3px_rgba(10,25,47,0.06)]',
)

export const authInputClassName = cn(
  'h-11 rounded-xl border border-neutral-200/70 bg-auth-input px-0 py-0 text-body-sm text-neutral-900',
  'placeholder:text-tertiary-400',
  'focus:border-transparent focus:bg-bg-surface focus:ring-2 focus:ring-action-auth/20',
  'shadow-none hover:border-neutral-200',
)

export const authLabelClassName =
  'block w-full text-start text-[0.8125rem] font-medium leading-snug text-neutral-700'

export const authSubmitButtonClassName = cn(
  'h-11 w-full rounded-xl border-0 text-body font-semibold',
  'bg-action-auth text-ink-inverse hover:bg-action-auth-hover',
  'shadow-[0_4px_14px_rgba(99,102,241,0.32)]',
)

export const fieldIconClassName = 'size-4 shrink-0'
