import { cn } from '@/common/utils/cn.js'
import { LOCALE_OPTIONS } from '@/common/i18n/applyLocale.js'
import { useT } from '@/common/i18n/useT.js'
import { useLocaleStore } from '@/store/useLocaleStore.js'
import { THEME_OPTIONS } from './applyTheme.js'
import { useThemeStore } from '@/store/useThemeStore.js'

function ThemePreview({ value }) {
  const frameStyle =
    value === 'dark'
      ? { background: '#0B1220' }
      : value === 'system'
        ? { background: 'linear-gradient(90deg, #F8FAFC 50%, #0B1220 50%)' }
        : { background: '#F8FAFC' }

  const sidebarStyle = { background: '#0A192F' }
  const panelStyle =
    value === 'light'
      ? { background: '#FFFFFF', borderColor: '#E2E8F0' }
      : { background: '#111827', borderColor: '#1E293B' }

  return (
    <span
      className="relative block h-16 overflow-hidden rounded-xl border border-[#E2E8F0]"
      style={frameStyle}
      aria-hidden="true"
    >
      <span className="absolute inset-y-2 start-2 w-4 rounded-md" style={sidebarStyle} />
      <span
        className="absolute inset-y-2 start-7 end-2 rounded-md border"
        style={panelStyle}
      />
    </span>
  )
}

function LocalePreview({ value }) {
  const isArabic = value === 'ar'

  return (
    <span
      className="relative flex h-16 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]"
      aria-hidden="true"
    >
      <span
        className="rounded-lg bg-white px-3 py-1.5 text-[13px] font-bold text-[#0A192F] shadow-sm"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {isArabic ? 'أب' : 'Aa'}
      </span>
    </span>
  )
}

export default function AppearanceSettings({ className }) {
  const t = useT()
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)
  const locale = useLocaleStore((state) => state.locale)
  const setLocale = useLocaleStore((state) => state.setLocale)

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="text-[14px] font-bold leading-5 text-[#0A192F]">{t('theme.title')}</h2>
        <p className="mt-0.5 text-[12px] leading-4 text-[#64748B]">{t('theme.description')}</p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label={t('theme.title')}>
          {THEME_OPTIONS.map((option) => {
            const selected = theme === option.value

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTheme(option.value)}
                className={cn(
                  'flex flex-col gap-2 rounded-2xl border p-2 text-start transition-colors',
                  selected
                    ? 'border-[#14B8A6] bg-[#F0FDFA] ring-2 ring-[#14B8A6]/20'
                    : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]',
                )}
              >
                <ThemePreview value={option.value} />
                <span>
                  <span className="block text-[13px] font-semibold leading-5 text-[#0A192F]">
                    {t(`theme.${option.value}`)}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-[#64748B]">
                    {t(`theme.${option.value}Description`)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="text-[14px] font-bold leading-5 text-[#0A192F]">{t('locale.title')}</h2>
        <p className="mt-0.5 text-[12px] leading-4 text-[#64748B]">{t('locale.description')}</p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label={t('locale.title')}>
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
                  'flex flex-col gap-2 rounded-2xl border p-2 text-start transition-colors',
                  selected
                    ? 'border-[#14B8A6] bg-[#F0FDFA] ring-2 ring-[#14B8A6]/20'
                    : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]',
                )}
              >
                <LocalePreview value={option.value} />
                <span>
                  <span className="block text-[13px] font-semibold leading-5 text-[#0A192F]">
                    {t(`locale.${option.value}`)}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] leading-4 text-[#64748B]">
                    {t(`locale.${option.value}Description`)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
