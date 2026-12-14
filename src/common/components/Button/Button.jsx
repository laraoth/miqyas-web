import { forwardRef } from 'react'
import { cn } from '../../utils/cn.js'

const variantStyles = {
  primary:
    'bg-action-primary text-ink-inverse hover:bg-action-primary-hover active:bg-action-primary-active focus-visible:ring-action-primary',
  secondary:
    'bg-action-secondary text-ink-primary hover:bg-action-secondary-hover active:bg-neutral-300 focus-visible:ring-neutral-400',
  outline:
    'border border-border bg-bg-surface text-ink-primary hover:bg-bg-muted active:bg-neutral-200 focus-visible:ring-border-focus',
  danger:
    'bg-action-destructive text-ink-inverse hover:bg-action-destructive-hover active:bg-status-error focus-visible:ring-status-error',
}

const sizeStyles = {
  sm: 'h-8 gap-1.5 px-3 text-body-sm rounded-md',
  md: 'h-10 gap-2 px-4 text-body rounded-md',
  lg: 'h-12 gap-2 px-6 text-body rounded-lg',
}

function Spinner({ className }) {
  return (
    <svg
      className={cn('size-4 animate-spin', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    className,
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  const isDisabled = disabled || isLoading

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      aria-disabled={isDisabled || undefined}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-base',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      {children && <span>{children}</span>}
      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  )
})

export default Button
