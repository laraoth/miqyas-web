import { forwardRef, useId, useState } from 'react'
import { cn } from '../../utils/cn.js'

function EyeIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  )
}

function EyeSlashIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
      />
    </svg>
  )
}

export function MailIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  )
}

export function LockIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  )
}

const Input = forwardRef(function Input(
  {
    label,
    helperText,
    error,
    id: idProp,
    type = 'text',
    disabled = false,
    startIcon,
    className,
    wrapperClassName,
    labelClassName,
    errorClassName,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const inputId = idProp ?? generatedId
  const helperId = `${inputId}-helper`
  const errorId = `${inputId}-error`
  const isPassword = type === 'password'
  const [showPassword, setShowPassword] = useState(false)
  const hasError = Boolean(error)
  const hasStartIcon = Boolean(startIcon)

  const describedBy = [
    helperText && !hasError ? helperId : null,
    hasError ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined

  const inputType = isPassword && showPassword ? 'text' : type
  const isLtrField = props.dir === 'ltr'

  return (
    <div className={cn('flex w-full flex-col gap-1', wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            'text-label font-medium text-ink-primary',
            labelClassName,
          )}
        >
          {label}
        </label>
      )}

      <div className="relative">
        {hasStartIcon && (
          <span
            className={cn(
              'pointer-events-none absolute inset-y-0 flex items-center text-tertiary-400',
              isLtrField ? 'left-0 pl-3.5' : 'end-0 pe-3.5',
            )}
            aria-hidden="true"
          >
            {startIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          type={inputType}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full rounded-md border bg-bg-surface px-3 py-2 text-body text-ink-primary',
            'placeholder:text-ink-muted',
            'transition-colors duration-base',
            'focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-0',
            'disabled:cursor-not-allowed disabled:bg-bg-muted disabled:text-ink-muted',
            hasError
              ? 'border-status-error focus:ring-status-error'
              : 'border-border hover:border-border-strong',
            hasStartIcon && (isLtrField ? 'pl-11' : 'pe-11'),
            isPassword && (isLtrField ? 'pr-11' : 'ps-11'),
            className,
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            tabIndex={0}
            disabled={disabled}
            onClick={() => setShowPassword((prev) => !prev)}
            className={cn(
              'absolute inset-y-0 flex items-center px-3',
              isLtrField ? 'right-0' : 'start-0',
              'text-tertiary-400 transition-colors duration-base',
              'hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
              'disabled:pointer-events-none disabled:opacity-50',
            )}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeSlashIcon className="size-5" />
            ) : (
              <EyeIcon className="size-5" />
            )}
          </button>
        )}
      </div>

      {helperText && !hasError && (
        <p id={helperId} className="text-caption text-ink-muted">
          {helperText}
        </p>
      )}

      {hasError && (
        <p
          id={errorId}
          className={cn('mt-0.5 text-[0.75rem] leading-snug text-status-error', errorClassName)}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
})

export default Input
