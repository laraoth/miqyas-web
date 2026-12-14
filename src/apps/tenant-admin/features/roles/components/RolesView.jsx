import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useRoles } from '../hooks/useRoles.js'
import { buildRoleStats } from '../mappers/roleMapper.js'
import RoleDetailsDrawer from './RoleDetailsDrawer.jsx'
import RolesPageHeader from './RolesPageHeader.jsx'
import RolesPagination from './RolesPagination.jsx'
import RolesStats from './RolesStats.jsx'
import RolesTable from './RolesTable.jsx'
import DeleteRoleConfirmModal from './modals/DeleteRoleConfirmModal.jsx'
import ManageUsersModal from './modals/ManageUsersModal.jsx'
import RoleFormModal from './modals/RoleFormModal.jsx'

export default function RolesView({ className }) {
  const {
    roles,
    isLoading,
    error,
    isSubmitting,
    createRole,
    updateRole,
    removeRole,
  } = useRoles()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [createError, setCreateError] = useState('')
  const [editingRole, setEditingRole] = useState(null)
  const [editError, setEditError] = useState('')
  const [managingUsersRole, setManagingUsersRole] = useState(null)
  const [deletingRole, setDeletingRole] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [detailsRole, setDetailsRole] = useState(null)

  const stats = useMemo(() => buildRoleStats(roles), [roles])

  const handleCreateRole = async (_role, form) => {
    setCreateError('')

    try {
      await createRole(form)
      setIsCreateModalOpen(false)
    } catch (requestError) {
      setCreateError(requestError.message)
      throw requestError
    }
  }

  const handleEditRole = async (role, form) => {
    setEditError('')

    try {
      const updated = await updateRole(role.id, {
        ...form,
        isCustomRole: role.isCustomRole,
      })
      setEditingRole(null)

      if (detailsRole?.id === role.id) {
        setDetailsRole(updated)
      }
    } catch (requestError) {
      setEditError(requestError.message)
      throw requestError
    }
  }

  const handleDeleteRole = async (role) => {
    setDeleteError('')

    try {
      await removeRole(role.id)
      setDeletingRole(null)

      if (detailsRole?.id === role.id) {
        setDetailsRole(null)
      }
    } catch (requestError) {
      setDeleteError(requestError.message)
      throw requestError
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <RolesPageHeader
        onCreateRole={() => setIsCreateModalOpen(true)}
        disabled={isSubmitting}
      />
      <RolesStats stats={stats} />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <RolesTable
          roles={roles}
          isLoading={isLoading}
          onViewDetails={setDetailsRole}
          onEditRole={setEditingRole}
          onManageUsers={setManagingUsersRole}
          onDeleteRole={setDeletingRole}
          className="rounded-none border-0 shadow-none"
        />
        <RolesPagination total={roles.length} pageSize={roles.length || 1} />
      </div>

      <RoleFormModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setCreateError('')
          setIsCreateModalOpen(false)
        }}
        onSubmit={handleCreateRole}
        mode="create"
        isSubmitting={isSubmitting}
        apiError={createError}
      />

      <RoleFormModal
        isOpen={Boolean(editingRole)}
        onClose={() => {
          setEditError('')
          setEditingRole(null)
        }}
        onSubmit={handleEditRole}
        role={editingRole}
        mode="edit"
        isSubmitting={isSubmitting}
        apiError={editError}
      />

      <ManageUsersModal
        isOpen={Boolean(managingUsersRole)}
        onClose={() => setManagingUsersRole(null)}
        role={managingUsersRole}
      />

      <DeleteRoleConfirmModal
        isOpen={Boolean(deletingRole)}
        onClose={() => {
          setDeleteError('')
          setDeletingRole(null)
        }}
        role={deletingRole}
        onConfirm={handleDeleteRole}
        isSubmitting={isSubmitting}
        apiError={deleteError}
      />

      <RoleDetailsDrawer
        isOpen={Boolean(detailsRole)}
        onClose={() => setDetailsRole(null)}
        role={detailsRole}
      />
    </div>
  )
}
