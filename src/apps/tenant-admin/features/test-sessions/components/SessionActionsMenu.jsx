import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { ActivityIcon, EyeIcon, MoreVerticalIcon, PauseIcon, PlayIcon, StopIcon } from './icons.jsx'

function getMenuPosition(triggerRect) {
  const menuWidth = 220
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

export default function SessionActionsMenu({
  session,
  onViewDetails,
  onViewEvents,
  onViewSanctions,
  onSuspend,
  onResume,
  onTerminate,
  readOnly = false,
}) {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0 })
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  const canSuspend = session.status === 'active'
  const canResume = session.status === 'suspended'
  const canTerminate = session.status === 'active' || session.status === 'suspended'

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
    action?.(session)
    setOpen(false)
  }

  const menuItems = [
    { key: 'view', label: 'عرض التفاصيل', icon: EyeIcon, action: onViewDetails },
    {
      key: 'events',
      label: 'عرض أحداث المراقبة',
      icon: ActivityIcon,
      action: onViewEvents,
    },
    ...(onViewSanctions
      ? [
          {
            key: 'sanctions',
            label: 'عرض العقوبات',
            icon: ActivityIcon,
            action: onViewSanctions,
          },
        ]
      : []),
    ...(!readOnly
      ? [
          {
            key: 'suspend',
            label: 'تعليق الجلسة',
            icon: PauseIcon,
            action: onSuspend,
            disabled: !canSuspend,
          },
          {
            key: 'resume',
            label: 'استئناف الجلسة',
            icon: PlayIcon,
            action: onResume,
            disabled: !canResume,
          },
          {
            key: 'terminate',
            label: 'إنهاء الجلسة',
            icon: StopIcon,
            action: onTerminate,
            danger: true,
            disabled: !canTerminate,
          },
        ]
      : []),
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
        aria-label={`إجراءات جلسة ${session.userName}`}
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
