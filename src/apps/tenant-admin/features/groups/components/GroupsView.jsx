import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { buildGroupStats } from '../mappers/cohortMapper.js'
import { useGroups } from '../hooks/useGroups.js'
import GroupDetailsDrawer from './GroupDetailsDrawer.jsx'
import GroupsPageHeader from './GroupsPageHeader.jsx'
import GroupsPagination from './GroupsPagination.jsx'
import GroupsStats from './GroupsStats.jsx'
import GroupsTable from './GroupsTable.jsx'
import DeleteGroupConfirmModal from './modals/DeleteGroupConfirmModal.jsx'
import GroupFormModal from './modals/GroupFormModal.jsx'
import ManageMembersModal from './modals/ManageMembersModal.jsx'

export default function GroupsView({ className }) {
  const {
    groups,
    isLoading,
    error,
    isSubmitting,
    fetchGroupDetails,
    createGroup,
    updateGroup,
    removeGroup,
    updateGroupMemberCount,
  } = useGroups()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [createError, setCreateError] = useState('')
  const [editingGroup, setEditingGroup] = useState(null)
  const [editError, setEditError] = useState('')
  const [managingMembersGroup, setManagingMembersGroup] = useState(null)
  const [deletingGroup, setDeletingGroup] = useState(null)
  const [deleteError, setDeleteError] = useState('')
  const [detailsGroup, setDetailsGroup] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')

  const stats = useMemo(() => buildGroupStats(groups), [groups])

  const handleCreateGroup = async (_group, form) => {
    setCreateError('')

    try {
      await createGroup(form)
      setIsCreateModalOpen(false)
    } catch (requestError) {
      setCreateError(requestError.message)
      throw requestError
    }
  }

  const handleEditGroup = async (group, form) => {
    setEditError('')

    try {
      await updateGroup(group.id, form)
      setEditingGroup(null)

      if (detailsGroup?.id === group.id) {
        const updated = await fetchGroupDetails(group.id)
        setDetailsGroup(updated)
      }
    } catch (requestError) {
      setEditError(requestError.message)
      throw requestError
    }
  }

  const handleViewDetails = async (group) => {
    setDetailsGroup(group)
    setDetailsLoading(true)
    setDetailsError('')

    try {
      const detail = await fetchGroupDetails(group.id)
      setDetailsGroup(detail)
    } catch (requestError) {
      setDetailsError(requestError.message)
    } finally {
      setDetailsLoading(false)
    }
  }

  const handleDeleteGroup = async (group) => {
    setDeleteError('')

    try {
      await removeGroup(group.id)
      setDeletingGroup(null)

      if (detailsGroup?.id === group.id) {
        setDetailsGroup(null)
      }
    } catch (requestError) {
      setDeleteError(requestError.message)
      throw requestError
    }
  }

  const handleMembersUpdated = (cohortId, memberCount) => {
    if (!cohortId) return
    updateGroupMemberCount(cohortId, memberCount)

    if (detailsGroup?.id === cohortId) {
      setDetailsGroup((current) =>
        current ? { ...current, memberCount } : current,
      )
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <GroupsPageHeader onCreateGroup={() => setIsCreateModalOpen(true)} />
      <GroupsStats stats={stats} />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <GroupsTable
          groups={groups}
          isLoading={isLoading}
          onViewDetails={handleViewDetails}
          onEditGroup={setEditingGroup}
          onManageMembers={setManagingMembersGroup}
          onDeleteGroup={setDeletingGroup}
          className="rounded-none border-0 shadow-none"
        />
        <GroupsPagination total={groups.length} pageSize={groups.length || 1} />
      </div>

      <GroupFormModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setCreateError('')
          setIsCreateModalOpen(false)
        }}
        onSubmit={handleCreateGroup}
        mode="create"
        isSubmitting={isSubmitting}
        apiError={createError}
      />

      <GroupFormModal
        isOpen={Boolean(editingGroup)}
        onClose={() => {
          setEditError('')
          setEditingGroup(null)
        }}
        onSubmit={handleEditGroup}
        group={editingGroup}
        mode="edit"
        isSubmitting={isSubmitting}
        apiError={editError}
      />

      <ManageMembersModal
        isOpen={Boolean(managingMembersGroup)}
        onClose={() => setManagingMembersGroup(null)}
        group={managingMembersGroup}
        onMembersUpdated={handleMembersUpdated}
      />

      <DeleteGroupConfirmModal
        isOpen={Boolean(deletingGroup)}
        onClose={() => {
          setDeleteError('')
          setDeletingGroup(null)
        }}
        group={deletingGroup}
        onConfirm={handleDeleteGroup}
        isSubmitting={isSubmitting}
        apiError={deleteError}
      />

      <GroupDetailsDrawer
        isOpen={Boolean(detailsGroup)}
        onClose={() => {
          setDetailsGroup(null)
          setDetailsError('')
        }}
        group={detailsGroup}
        isLoading={detailsLoading}
        error={detailsError}
      />
    </div>
  )
}
