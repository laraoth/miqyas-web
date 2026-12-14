import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  CheckCircleIcon,
  EditIcon,
  EyeIcon,
  MoreVerticalIcon,
  TrashIcon,
  XCircleIcon,
} from './icons.jsx'

function getMenuPosition(triggerRect) {
  const menuWidth = 196
  const menuHeight = 220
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

export default function WorkflowActionsMenu({
  workflow,
  onViewDetails,
  onEdit,
  onActivate,
  onDeactivate,
  onDelete,
}) {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  const isActive = workflow.status === 'active'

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

  const runAction = (action) => {
    action?.(workflow)
    setOpen(false)
  }

  const menuItems = [
    { key: 'view', label: 'عرض التفاصيل', icon: EyeIcon, action: onViewDetails },
    { key: 'edit', label: 'تعديل', icon: EditIcon, action: onEdit },
    {
      key: 'activate',
      label: 'تفعيل',
      icon: CheckCircleIcon,
      action: onActivate,
      disabled: isActive,
    },
    {
      key: 'deactivate',
      label: 'تعطيل',
      icon: XCircleIcon,
      action: onDeactivate,
      disabled: !isActive,
    },
    { key: 'delete', label: 'حذف', icon: TrashIcon, action: onDelete, danger: true },
  ]

  return (
    <div className="relative flex items-center justify-center">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          'inline-flex size-4 items-center justify-center rounded-lg text-[#94A3B8] transition-colors',
          open ? 'bg-[#F8FAFC] text-[#64748B]' : 'hover:bg-[#F8FAFC] hover:text-[#64748B]',
        )}
        aria-label={`إجراءات ${workflow.name}`}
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
              className="fixed z-[100] min-w-[196px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
            >
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => runAction(item.action)}
                  className={cn(
                    'flex w-full items-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-start text-[12px] font-medium leading-4 transition-colors',
                    item.disabled
                      ? 'cursor-not-allowed text-[#CBD5E1]'
                      : item.danger
                        ? 'text-[#EF4444] hover:bg-[#FFF1F2]'
                        : 'text-[#334155] hover:bg-[#F8FAFC]',
                  )}
                >
                  <item.icon className="size-3 shrink-0" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
