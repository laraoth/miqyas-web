import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { BanIcon, EditIcon, KeyIcon, MoreVerticalIcon } from './icons.jsx'

function getMenuPosition(triggerRect) {
  const menuWidth = 220
  const menuHeight = 88
  const gap = 4
  const padding = 12

  let left = triggerRect.left
  let top = triggerRect.bottom + gap

  if (left + menuWidth > window.innerWidth - padding) {
    left = triggerRect.right - menuWidth
  }

  if (left < padding) {
    left = padding
  }

  if (top + menuHeight > window.innerHeight - padding) {
    top = Math.max(padding, triggerRect.top - menuHeight - gap)
  }

  return { top, left }
}

export default function UserActionsMenu({
  user,
  disabled = false,
  onEdit,
  onDisable,
  onResetPassword,
}) {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open || !triggerRef.current) return

    const updatePosition = () => {
      if (!triggerRef.current) return
      setMenuStyle(getMenuPosition(triggerRef.current.getBoundingClientRect()))
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)

    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event) => {
      if (
        !triggerRef.current?.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const handleDisable = () => {
    onDisable?.(user)
  }

  const handleEdit = () => {
    onEdit?.(user)
    setOpen(false)
  }

  const handleResetPassword = () => {
    onResetPassword?.(user)
    setOpen(false)
  }

  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={handleDisable}
        disabled={disabled || user.status === 'inactive'}
        className={cn(
          'inline-flex size-4 items-center justify-center rounded-lg text-[#94A3B8] transition-colors',
          user.status === 'inactive' || disabled
            ? 'cursor-not-allowed opacity-40'
            : 'hover:bg-[#FFF1F2] hover:text-[#EF4444]',
        )}
        aria-label={`تعطيل ${user.name}`}
      >
        <BanIcon className="size-3.5" />
      </button>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        disabled={disabled}
        className={cn(
          'inline-flex size-4 items-center justify-center rounded-lg text-[#94A3B8] transition-colors',
          open ? 'bg-[#F8FAFC] text-[#64748B]' : 'hover:bg-[#F8FAFC] hover:text-[#64748B]',
          disabled && 'cursor-not-allowed opacity-40',
        )}
        aria-label={`المزيد - ${user.name}`}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <MoreVerticalIcon />
      </button>

      {open
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              dir="rtl"
              style={{ top: menuStyle.top, left: menuStyle.left }}
              className="fixed z-[100] min-w-[220px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleEdit}
                className="flex w-full items-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-start text-[12px] font-medium leading-4 text-[#334155] transition-colors hover:bg-[#F8FAFC]"
              >
                <EditIcon className="size-3 shrink-0 text-[#64748B]" />
                <span>تعديل المستخدم</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleResetPassword}
                className="flex w-full items-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-start text-[12px] font-medium leading-4 text-[#334155] transition-colors hover:bg-[#F8FAFC]"
              >
                <KeyIcon className="size-3 shrink-0 text-[#64748B]" />
                <span>إعادة تعيين كلمة المرور</span>
              </button>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
