import { cn } from '../../utils/cn.js'

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

function Card({ padding = 'none', className, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-bg-surface shadow-sm',
        paddingStyles[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CardHeader({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'border-b border-border-subtle px-4 py-3',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CardBody({ padding = 'md', className, children, ...props }) {
  return (
    <div className={cn(paddingStyles[padding], className)} {...props}>
      {children}
    </div>
  )
}

function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'border-t border-border-subtle px-4 py-3',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Body = CardBody
Card.Footer = CardFooter

export default Card
