import { useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import UserAvatar from '../../../users/components/UserAvatar.jsx'
import { useCohortMembers } from '../../hooks/useCohortMembers.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { CloseIcon, PlusIcon, UsersIcon } from '../icons.jsx'

export default function ManageMembersModal({
  isOpen,
  onClose,
  group,
  onMembersUpdated,
}) {
  const formId = useId()
  const [selectedUserId, setSelectedUserId] = useState('')

  const {
    members,
    availableUsers,
    isLoading,
    isSubmitting,
    error,
    addMember,
    removeMember,
  } = useCohortMembers(group?.id, isOpen)

  const handleClose = () => {
    setSelectedUserId('')
    onClose()
  }

  const handleRemoveMember = async (userId) => {
    try {
      const memberCount = await removeMember(userId)
      onMembersUpdated?.(group?.id, memberCount)
    } catch {
      // Error shown in modal.
    }
  }

  const handleAddMember = async () => {
    if (!selectedUserId) return

    try {
      const memberCount = await addMember(selectedUserId)
      setSelectedUserId('')
      onMembersUpdated?.(group?.id, memberCount)
    } catch {
      // Error shown in modal.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className={MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={UsersIcon}
          title="إدارة الأعضاء"
          description={
            group
              ? `إضافة أو إزالة الأعضاء من مجموعة "${group.name}".`
              : undefined
          }
          onClose={handleClose}
        />

        <div className="flex flex-col gap-2 px-2.5 py-1.5">
          {error ? (
            <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {error}
            </div>
          ) : null}

          <div>
            <p className="mb-1 text-[13px] font-medium leading-4 text-[#0A192F]">
              الأعضاء الحاليون ({members.length})
            </p>
            <div className="flex max-h-[200px] flex-col gap-1 overflow-y-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1">
              {isLoading ? (
                <p className="px-1.5 py-2 text-center text-[12px] leading-4 text-[#94A3B8]">
                  جاري تحميل الأعضاء...
                </p>
              ) : members.length === 0 ? (
                <p className="px-1.5 py-2 text-center text-[12px] leading-4 text-[#94A3B8]">
                  لا يوجد أعضاء في هذه المجموعة
                </p>
              ) : (
                members.map((member, index) => (
                  <div
                    key={member.id ?? member.userId}
                    className="flex items-center justify-between gap-2 rounded-md bg-white px-1.5 py-1 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <UserAvatar name={member.name} index={index} />
                      <div className="min-w-0 text-start">
                        <p className="truncate text-[12px] font-semibold leading-4 text-[#0A192F]">
                          {member.name}
                        </p>
                        <p className="truncate text-[10px] leading-4 text-[#94A3B8]" dir="ltr">
                          {member.email}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member.userId)}
                      disabled={isSubmitting}
                      className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#FFF1F2] hover:text-[#EF4444] disabled:opacity-50"
                      aria-label={`إزالة ${member.name}`}
                    >
                      <CloseIcon className="scale-75" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <FieldLabel htmlFor={`${formId}-user`}>إضافة عضو للمجموعة</FieldLabel>
            <div className="flex items-center gap-1.5">
              <div className="min-w-0 flex-1">
                <SelectField
                  id={`${formId}-user`}
                  icon={UsersIcon}
                  value={selectedUserId}
                  onChange={(event) => setSelectedUserId(event.target.value)}
                  disabled={isLoading || isSubmitting}
                >
                  <option value="">اختر مستخدماً...</option>
                  {availableUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </SelectField>
              </div>
              <button
                type="button"
                onClick={handleAddMember}
                disabled={!selectedUserId || isSubmitting || isLoading}
                className={cn(
                  primaryButtonClassName,
                  'h-4 shrink-0 disabled:cursor-not-allowed disabled:opacity-50',
                )}
              >
                <span>{isSubmitting ? '...' : 'إضافة'}</span>
                <PlusIcon className="shrink-0 text-white" />
              </button>
            </div>
          </div>
        </div>

        <ModalFooter>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إغلاق
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
