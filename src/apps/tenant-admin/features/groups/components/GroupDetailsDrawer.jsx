import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import UserAvatar from '../../users/components/UserAvatar.jsx'
import { useCohortMembersList } from '../hooks/useCohortMembers.js'
import GroupStatusBadge from './GroupStatusBadge.jsx'
import { CloseIcon, LayersIcon } from './icons.jsx'

export default function GroupDetailsDrawer({
  isOpen,
  onClose,
  group,
  isLoading: isGroupLoading = false,
  error: groupError = '',
}) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  const {
    members,
    isLoading: isMembersLoading,
    error: membersError,
    memberCount,
  } = useCohortMembersList(group?.id, isOpen)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
    } else if (shouldRender) {
      setIsClosing(true)
      const timer = setTimeout(() => {
        setShouldRender(false)
        setIsClosing(false)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isOpen, shouldRender])

  const handleClose = useCallback(() => {
    onClose?.()
  }, [onClose])

  useEffect(() => {
    if (!shouldRender) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [shouldRender, handleClose])

  useEffect(() => {
    if (!shouldRender) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [shouldRender])

  if (!shouldRender || !group) return null

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        className={cn(
          'absolute inset-0 bg-primary-950/50 backdrop-blur-[1px]',
          isClosing ? 'animate-fade-out' : 'animate-fade-in',
        )}
        aria-hidden="true"
        onClick={handleClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        dir="rtl"
        className={cn(
          'absolute inset-y-0 end-0 flex w-full max-w-[400px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <LayersIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                {group.name}
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">تفاصيل المجموعة</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
            aria-label="إغلاق"
          >
            <CloseIcon className="scale-90" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
          {isGroupLoading ? (
            <p className="text-[12px] leading-4 text-[#64748B]">جاري تحميل التفاصيل...</p>
          ) : null}

          {groupError ? (
            <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {groupError}
            </p>
          ) : null}

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الحالة</span>
              <GroupStatusBadge status={group.status} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">رمز المجموعة</span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]" dir="ltr">
                {group.code}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">نوع المجموعة</span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {group.cohortTypeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                تاريخ الإنشاء
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {group.createdAt}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                عدد الأعضاء
              </span>
              <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                {memberCount || group.memberCount || 0}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الوصف</span>
              <p className="mt-0.5 text-[12px] leading-5 text-[#334155]">{group.description}</p>
            </div>
          </section>

          <section>
            <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              الأعضاء ({memberCount})
            </h3>

            {membersError ? (
              <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
                {membersError}
              </p>
            ) : isMembersLoading ? (
              <p className="rounded-lg border border-dashed border-[#E2E8F0] px-2 py-3 text-center text-[12px] leading-4 text-[#94A3B8]">
                جاري تحميل الأعضاء...
              </p>
            ) : members.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#E2E8F0] px-2 py-3 text-center text-[12px] leading-4 text-[#94A3B8]">
                لا يوجد أعضاء في هذه المجموعة
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {members.map((member, index) => (
                  <li
                    key={member.id ?? member.userId}
                    className="flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5"
                  >
                    <UserAvatar name={member.name} index={index} />
                    <div className="min-w-0 text-start">
                      <p className="truncate text-[12px] font-semibold leading-4 text-[#0A192F]">
                        {member.name}
                      </p>
                      <p className="truncate text-[10px] leading-4 text-[#94A3B8]" dir="ltr">
                        {member.email}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
