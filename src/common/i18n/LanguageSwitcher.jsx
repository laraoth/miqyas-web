import { cn } from '@/common/utils/cn.js'
import { LOCALE_OPTIONS } from '@/common/i18n/applyLocale.js'
import { useT } from '@/common/i18n/useT.js'
import { useLocaleStore } from '@/store/useLocaleStore.js'

export default function LanguageSwitcher({ className }) {
  const t = useT()
  const locale = useLocaleStore((state) => state.locale)
  const setLocale = useLocaleStore((state) => state.setLocale)

  return (
    <div
      className={cn('flex items-center justify-center gap-1', className)}
      role="radiogroup"
      aria-label={t('locale.title')}
    >
      {LOCALE_OPTIONS.map((option) => {
        const selected = locale === option.value

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setLocale(option.value)}
            className={cn(
              'rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition-colors',
              selected
                ? 'bg-[#EEF2FF] text-[#4338CA]'
                : 'text-tertiary-400 hover:bg-neutral-100 hover:text-neutral-700',
            )}
          >
            {option.code}
          </button>
        )
      })}
    </div>
  )
}
