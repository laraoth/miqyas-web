import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { useAccount } from '../hooks/useAccount.js'
import AppearanceSettings from '@/common/theme/AppearanceSettings.jsx'
import { CENTRAL_ACCOUNT_TAB_KEYS } from '../constants/identityLabels.js'
import AccountTabs from './AccountTabs.jsx'
import PermissionsTab from './PermissionsTab.jsx'
import ProfileTab from './ProfileTab.jsx'
import SessionsTab from './SessionsTab.jsx'

export default function AccountView({ className }) {
  const t = useT()
  const [activeTab, setActiveTab] = useState('profile')
  const {
    profile,
    permissions,
    sessions,
    isLoading,
    isSubmitting,
    error,
    isCentral,
    saveProfile,
    removeSession,
    removeAllSessions,
  } = useAccount(activeTab)

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <header className="flex flex-col items-start gap-1">
        <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">{t('account.title')}</h1>
        <p className="text-[13px] leading-5 text-[#64748B]">
          {t(isCentral ? 'account.centralDescription' : 'account.description')}
        </p>
      </header>

      <AccountTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabKeys={isCentral ? CENTRAL_ACCOUNT_TAB_KEYS : undefined}
      />

      {activeTab === 'profile' ? (
        <ProfileTab
          profile={profile}
          isLoading={isLoading}
          isSubmitting={isSubmitting}
          error={error}
          onSave={saveProfile}
        />
      ) : null}

      {activeTab === 'appearance' ? <AppearanceSettings /> : null}

      {activeTab === 'permissions' ? (
        <PermissionsTab permissions={permissions} isLoading={isLoading} error={error} />
      ) : null}

      {activeTab === 'sessions' ? (
        <SessionsTab
          sessions={sessions}
          isLoading={isLoading}
          isSubmitting={isSubmitting}
          error={error}
          onRevokeSession={removeSession}
          onRevokeAllSessions={removeAllSessions}
        />
      ) : null}
    </div>
  )
}
