import { cn } from '@/common/utils/cn.js'
import { useLocale } from '@/common/i18n/useT.js'
import { BRAND_ASSETS, getBrandName } from './brand.js'

export default function BrandLogo({
  variant = 'dark',
  compact = false,
  className,
  imgClassName,
}) {
  const locale = useLocale() === 'en' ? 'en' : 'ar'
  const name = getBrandName(locale)
  const src = compact
    ? BRAND_ASSETS.icon[variant]
    : BRAND_ASSETS.wordmark[variant][locale]

  return (
    <span className={cn('inline-flex items-center', className)}>
      <img
        src={src}
        alt={name}
        className={cn(
          compact ? 'size-8 object-contain' : 'h-8 w-auto max-w-[168px] object-contain object-start',
          imgClassName,
        )}
      />
    </span>
  )
}
