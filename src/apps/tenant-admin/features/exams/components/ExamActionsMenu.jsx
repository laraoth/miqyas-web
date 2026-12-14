import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import {
  ArchiveIcon,
  EditIcon,
  EyeIcon,
  MoreVerticalIcon,
  PublishIcon,
  TrashIcon,
} from './icons.jsx'

function getMenuPosition(triggerRect) {
  const menuWidth = 192
  const menuHeight = 220
  const gap = 4
  const padding = 12

  let left = triggerRect.left
  let top = triggerRect.bottom + gap

  if (left + menuWidth > window.innerWidth - padding) {
    left = triggerRect.right - menuWidth
  }
  if (left < padding) left = padding
  if (top + menuHeight > window.innerHeight - padding) {
    top = Math.max(padding, triggerRect.top - menuHeight - gap)
  }

  return { top, left }
}

export default function ExamActionsMenu({
  exam,
  basePath = '/tenant-admin/exams',
  disabled = false,
  onEdit,
  onPublish,
  onArchive,
  onDelete,
}) {
  const navigate = useNavigate()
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
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const runAction = (action) => {
    action?.(exam)
    setOpen(false)
  }

  const menuItems = [
    {
      key: 'view',
      label: 'عرض التفاصيل',
      icon: EyeIcon,
      action: () => navigate(`${basePath}/${exam.id}`),
    },
    { key: 'edit', label: 'تعديل', icon: EditIcon, action: onEdit },
    ...(exam.status === 'draft'
      ? [{ key: 'publish', label: 'نشر', icon: PublishIcon, action: onPublish }]
      : []),
    ...(exam.status === 'published'
      ? [{ key: 'archive', label: 'أرشفة', icon: ArchiveIcon, action: onArchive }]
      : []),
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
        aria-label={`إجراءات ${exam.name}`}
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
              className="fixed z-[100] min-w-[192px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1 shadow-lg"
            >
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(item.action)}
                  className={cn(
                    'flex w-full items-center gap-1.5 px-2 py-1.5 text-start text-[12px] font-medium leading-4',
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
