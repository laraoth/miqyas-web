import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import { useUserDetails } from '../../hooks/useUserDetails.js'
import EditUserModal from '../modals/EditUserModal.jsx'
import ResetPasswordModal from '../modals/ResetPasswordModal.jsx'
import UserAccountInfo from './UserAccountInfo.jsx'
import UserActivityLog from './UserActivityLog.jsx'
import UserCohortsTable from './UserCohortsTable.jsx'
import UserDetailsPageHeader from './UserDetailsPageHeader.jsx'
import UserDetailsStats from './UserDetailsStats.jsx'
import UserProfileSummaryCard from './UserProfileSummaryCard.jsx'

export default function UserDetailsView({ className }) {
  const { userId } = useParams()
  const {
    user,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    updateUser,
    resetPassword,
  } = useUserDetails(userId)

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isResetOpen, setIsResetOpen] = useState(false)

  if (isLoading) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <p className="text-sm text-[#64748B]">جاري تحميل تفاصيل المستخدم...</p>
      </div>
    )
  }

  if ((error && !user) || !user) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error || 'تعذر العثور على هذا المستخدم. قد يكون محذوفاً أو غير متاح.'}
        </div>
      </div>
    )
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <UserDetailsPageHeader
        user={user}
        onEdit={() => setIsEditOpen(true)}
        onResetPassword={() => setIsResetOpen(true)}
        disabled={isSubmitting}
      />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <UserProfileSummaryCard user={user} />
      <UserDetailsStats stats={user.stats} />

      <section
        className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_340px]"
        aria-label="تفاصيل حساب المستخدم"
      >
        <div className="flex min-w-0 flex-col gap-2">
          <UserAccountInfo user={user} />
          <UserCohortsTable cohorts={user.cohorts} />
        </div>

        <aside className="min-w-0">
          <UserActivityLog activities={user.activities} />
        </aside>
      </section>

      <EditUserModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        user={user}
        onSubmit={updateUser}
        isSubmitting={isSubmitting}
      />

      <ResetPasswordModal
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        user={user}
        onConfirm={resetPassword}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
