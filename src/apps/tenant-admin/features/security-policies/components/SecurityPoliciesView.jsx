import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { getSecurityStats } from '../constants/securityPoliciesData.js'
import { useSecurityPolicies } from '../hooks/useSecurityPolicies.js'
import SaveConfirmModal from './modals/SaveConfirmModal.jsx'
import SecurityPoliciesActions from './SecurityPoliciesActions.jsx'
import SecurityPoliciesPageHeader from './SecurityPoliciesPageHeader.jsx'
import SecurityPoliciesPanel from './SecurityPoliciesPanel.jsx'
import SecurityPoliciesStats from './SecurityPoliciesStats.jsx'

export default function SecurityPoliciesView({ className }) {
  const {
    settings,
    setSettings,
    isLoading,
    isSubmitting,
    error,
    hasChanges,
    savePolicies,
    cancelChanges,
  } = useSecurityPolicies()

  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const stats = useMemo(
    () => (settings ? getSecurityStats(settings) : []),
    [settings],
  )

  const handleSave = async () => {
    setSaveMessage('')

    try {
      await savePolicies()
      setSaveMessage('تم حفظ سياسات الأمان بنجاح.')
      setIsConfirmOpen(false)
    } catch {
      // Error handled by hook.
    }
  }

  const handleCancel = () => {
    cancelChanges()
    setSaveMessage('')
  }

  const handleChange = (nextSettings) => {
    setSettings(nextSettings)
    setSaveMessage('')
  }

  if (isLoading || !settings) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <SecurityPoliciesPageHeader />
        <p className="text-sm text-[#64748B]">جاري تحميل سياسات الأمان...</p>
      </div>
    )
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <SecurityPoliciesPageHeader />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {saveMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {saveMessage}
        </div>
      ) : null}

      <SecurityPoliciesStats stats={stats} />
      <SecurityPoliciesPanel
        settings={settings}
        onChange={handleChange}
        disabled={isSubmitting}
      />
      <SecurityPoliciesActions
        hasChanges={hasChanges}
        isSubmitting={isSubmitting}
        onSave={() => setIsConfirmOpen(true)}
        onCancel={handleCancel}
      />

      <SaveConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleSave}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
