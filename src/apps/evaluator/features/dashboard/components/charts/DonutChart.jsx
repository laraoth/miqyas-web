import { useMemo } from 'react'
import { cn } from '@/common/utils/cn.js'

export default function DonutChart({ segments, size = 140, strokeWidth = 22, className }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const center = size / 2

  const total = segments.reduce((sum, segment) => sum + segment.value, 0)

  const arcs = useMemo(() => {
    let offset = 0

    return segments.map((segment) => {
      const fraction = total === 0 ? 0 : segment.value / total
      const dash = fraction * circumference
      const arc = {
        ...segment,
        dash,
        offset: -offset,
        percentage: Math.round(fraction * 100),
      }
      offset += dash
      return arc
    })
  }, [segments, total, circumference])

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} role="img" aria-hidden="true">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
          />
          {arcs.map((arc) => (
            <circle
              key={arc.key}
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={arc.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${arc.dash} ${circumference - arc.dash}`}
              strokeDashoffset={arc.offset}
              strokeLinecap="butt"
              transform={`rotate(-90 ${center} ${center})`}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold leading-7 text-[#0A192F]">{total}</span>
          <span className="text-[10px] leading-4 text-[#64748B]">الإجمالي</span>
        </div>
      </div>

      <ul className="flex w-full flex-col gap-1">
        {arcs.map((arc) => (
          <li key={arc.key} className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1">
              <span
                className="size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: arc.color }}
                aria-hidden="true"
              />
              <span className="truncate text-[11px] leading-4 text-[#475569]">{arc.label}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <span className="text-[11px] font-semibold leading-4 text-[#0A192F]">
                {arc.value}
              </span>
              <span className="text-[10px] leading-4 text-[#94A3B8]">({arc.percentage}%)</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
