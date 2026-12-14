import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  ChartIcon,
  CheckBadgeIcon,
  EditIcon,
  EyeIcon,
  LinkIcon,
  MoreVerticalIcon,
  TrashIcon,
} from './icons.jsx'

function getMenuPosition(triggerRect) {
  const menuWidth = 200
  const menuHeight = 240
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

export default function QuestionActionsMenu({
  question,
  disabled = false,
  onViewDetails,
  onEdit,
  onLinkCompetency,
  onApproveVersion,
  onPsychometrics,
  onDelete,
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

  const runAction = (action) => {
    action?.(question)
    setOpen(false)
  }

  const menuItems = [
    { key: 'view', label: 'عرض التفاصيل', icon: EyeIcon, action: onViewDetails },
    { key: 'edit', label: 'تعديل', icon: EditIcon, action: onEdit },
    { key: 'link', label: 'ربط كفاءة', icon: LinkIcon, action: onLinkCompetency },
    { key: 'approve', label: 'اعتماد النسخة', icon: CheckBadgeIcon, action: onApproveVersion },
    { key: 'psycho', label: 'قياس نفسي', icon: ChartIcon, action: onPsychometrics },
    { key: 'delete', label: 'حذف', icon: TrashIcon, action: onDelete, danger: true },
  ]

  return (
    <div className="relative flex items-center justify-center">
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          'inline-flex size-4 items-center justify-center rounded-lg text-[#94A3B8] transition-colors',
          open ? 'bg-[#F8FAFC] text-[#64748B]' : 'hover:bg-[#F8FAFC] hover:text-[#64748B]',
          disabled && 'cursor-not-allowed opacity-50',
        )}
        aria-label="إجراءات السؤال"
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
              className="fixed z-[100] min-w-[200px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
            >
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(item.action)}
                  className={cn(
                    'flex w-full items-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-start text-[12px] font-medium leading-4 transition-colors',
                    item.danger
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
