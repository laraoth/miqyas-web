import AppearanceSettings from '@/common/theme/AppearanceSettings.jsx'
import { useT } from '@/common/i18n/useT.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import {
  CardTitle,
  PageHeader,
  SoftCard,
  PrimaryButton,
  gridGapClassName,
} from '../components/ui.jsx'
import {
  getCandidateDisplayName,
  getCandidateInitials,
} from '../utils/candidateUser.js'
import { cn } from '@/common/utils/cn.js'

export default function SettingsPage() {
  const t = useT()
  const user = useAuthStore((state) => state.user)
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const displayName = getCandidateDisplayName(user)
  const initials = getCandidateInitials(user)

  return (
    <div>
      <PageHeader
        title={t('candidate.settingsTitle')}
        description={t('candidate.settingsDescription')}
      />

      <div className={cn('grid lg:grid-cols-12', gridGapClassName)}>
        <SoftCard className="space-y-2.5 lg:col-span-5">
          <CardTitle>{t('candidate.profile')}</CardTitle>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#14B8A6] text-[12px] font-bold text-white">
              {initials}
            </span>
            <div>
              <p className="text-[13px] font-bold">{displayName}</p>
              <p className="text-[11px] text-[#94A3B8]">
                {user?.email || '—'}
                {user?.id ? ` · ${user.id}` : ''}
              </p>
            </div>
          </div>
        </SoftCard>

        <SoftCard className="space-y-1 lg:col-span-7">
          <CardTitle className="mb-1">{t('candidate.examPrefs')}</CardTitle>
          <ToggleRow label={t('candidate.timerAlerts')} enabled />
          <ToggleRow label={t('candidate.focusMode')} enabled />
          <ToggleRow label={t('candidate.autoSync')} enabled />
        </SoftCard>

        <div className="lg:col-span-12">
          <AppearanceSettings className="shadow-none" />
        </div>

        <SoftCard className="lg:col-span-8">
          <CardTitle>{t('candidate.support')}</CardTitle>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-[#64748B]">
            {t('candidate.supportBody')}
          </p>
        </SoftCard>

        <div className="flex items-end lg:col-span-4">
          <PrimaryButton tone="black" className="w-full sm:w-full" onClick={() => clearAuth()}>
            {t('auth.logout')}
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}

function ToggleRow({ label, enabled }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-[#F1F5F9] py-2.5 first:border-t-0 first:pt-0">
      <span className="text-[12px] font-medium">{label}</span>
      <span
        className={`inline-flex h-5 w-9 items-center rounded-full px-0.5 ${enabled ? 'bg-[#14B8A6]' : 'bg-[#CBD5E1]'}`}
      >
        <span
          className={`size-4 rounded-full bg-white transition ${enabled ? '-translate-x-4' : ''}`}
        />
      </span>
    </div>
  )
}
