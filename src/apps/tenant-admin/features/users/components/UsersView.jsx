import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useUsers } from '../hooks/useUsers.js'
import CreateUserModal from './modals/CreateUserModal.jsx'
import DisableUserConfirmModal from './modals/DisableUserConfirmModal.jsx'
import EditUserModal from './modals/EditUserModal.jsx'
import ResetPasswordModal from './modals/ResetPasswordModal.jsx'
import RecentUserActivities from './RecentUserActivities.jsx'
import UsersFilters from './UsersFilters.jsx'
import UsersPageHeader from './UsersPageHeader.jsx'
import UsersPagination from './UsersPagination.jsx'
import UsersStats from './UsersStats.jsx'
import UsersTable from './UsersTable.jsx'

export default function UsersView({ className }) {
  const {
    users,
    stats,
    totalUsers,
    searchQuery,
    setSearchQuery,
    userTypeFilter,
    setUserTypeFilter,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createUser,
    updateUser,
    deactivateUser,
    resetPassword,
  } = useUsers()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [disablingUser, setDisablingUser] = useState(null)
  const [resetPasswordUser, setResetPasswordUser] = useState(null)

  const handleDisableUser = async (user) => {
    try {
      await deactivateUser(user)
      setDisablingUser(null)
    } catch {
      // Error handled by hook.
    }
  }

  const handleResetPassword = async (user, form) => {
    try {
      await resetPassword(user, form)
      setResetPasswordUser(null)
    } catch {
      // Error handled by hook.
    }
  }

  if (isLoading) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <UsersPageHeader
          onCreateUser={() => setIsCreateModalOpen(true)}
        />
        <p className="text-sm text-[#64748B]">جاري تحميل المستخدمين...</p>
      </div>
    )
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <UsersPageHeader
        onCreateUser={() => setIsCreateModalOpen(true)}
      />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="whitespace-pre-wrap break-all rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <UsersStats stats={stats} />

      <section
        className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_336px]"
        aria-label="قائمة المستخدمين والنشاطات"
      >
        <div className="flex min-w-0 flex-col gap-2">
          <UsersFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            userTypeFilter={userTypeFilter}
            onUserTypeFilterChange={setUserTypeFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />

          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
            <UsersTable
              users={users}
              isSubmitting={isSubmitting}
              onEditUser={setEditingUser}
              onDisableUser={setDisablingUser}
              onResetPassword={setResetPasswordUser}
              className="rounded-none border-0 shadow-none"
            />
            <UsersPagination total={totalUsers} filteredTotal={users.length} />
          </div>
        </div>

        <aside className="min-w-0">
          <RecentUserActivities />
        </aside>
      </section>

      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={createUser}
        isSubmitting={isSubmitting}
      />

      <EditUserModal
        isOpen={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
        user={editingUser}
        onSubmit={updateUser}
        isSubmitting={isSubmitting}
      />

      <DisableUserConfirmModal
        isOpen={Boolean(disablingUser)}
        onClose={() => setDisablingUser(null)}
        user={disablingUser}
        onConfirm={() => handleDisableUser(disablingUser)}
        isSubmitting={isSubmitting}
      />

      <ResetPasswordModal
        isOpen={Boolean(resetPasswordUser)}
        onClose={() => setResetPasswordUser(null)}
        user={resetPasswordUser}
        onConfirm={handleResetPassword}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
