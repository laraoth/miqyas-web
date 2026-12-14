import { useEffect, useId, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import {
  INGEST_PROCTOR_EVENT_TYPES,
  PROCTOR_EVENT_SEVERITY_OPTIONS,
  getDefaultIngestSeverity,
  getProctorEventLabel,
} from '../constants/testSessionsData.js'

const selectClassName =
  'h-4 w-full rounded-lg border border-[#E2E8F0] bg-white px-1.5 text-[12px] leading-5 text-[#0A192F] focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20'

export default function IngestProctorEventForm({
  sessionId,
  onSubmit,
  isSubmitting = false,
}) {
  const typeId = useId()
  const severityId = useId()
  const defaultType = INGEST_PROCTOR_EVENT_TYPES[0]
  const [eventType, setEventType] = useState(defaultType)
  const [severityLevel, setSeverityLevel] = useState(getDefaultIngestSeverity(defaultType))
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    setEventType(defaultType)
    setSeverityLevel(getDefaultIngestSeverity(defaultType))
    setSuccessMessage('')
  }, [defaultType, sessionId])

  const handleTypeChange = (value) => {
    setEventType(value)
    setSeverityLevel(getDefaultIngestSeverity(value))
    setSuccessMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!eventType || isSubmitting) return

    setSuccessMessage('')
    try {
      await onSubmit?.({
        eventType,
        severityLevel,
      })
      setSuccessMessage('تم تسجيل الحدث.')
    } catch {
      // The drawer shows the API error from the hook.
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] p-3"
    >
      <p className="text-[12px] font-semibold leading-4 text-[#0A192F]">تسجيل حدث يدوي</p>

      <div>
        <label htmlFor={typeId} className="mb-0.5 block text-[11px] font-medium text-[#334155]">
          نوع الحدث
        </label>
        <select
          id={typeId}
          value={eventType}
          onChange={(event) => handleTypeChange(event.target.value)}
          disabled={isSubmitting}
          className={selectClassName}
        >
          {INGEST_PROCTOR_EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {getProctorEventLabel(type)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={severityId} className="mb-0.5 block text-[11px] font-medium text-[#334155]">
          الشدة
        </label>
        <select
          id={severityId}
          value={severityLevel}
          onChange={(event) => {
            setSeverityLevel(event.target.value)
            setSuccessMessage('')
          }}
          disabled={isSubmitting}
          className={selectClassName}
        >
          {PROCTOR_EVENT_SEVERITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {successMessage ? (
        <p className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-1 text-[11px] text-[#15803D]">
          {successMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting || !eventType}
        className={cn(
          'inline-flex h-4 items-center justify-center rounded-lg bg-[#14B8A6] px-2',
          'text-[12px] font-semibold leading-5 text-white',
          'transition-colors hover:bg-[#0D9488] disabled:cursor-not-allowed disabled:opacity-60',
        )}
      >
        {isSubmitting ? 'جاري التسجيل...' : 'تسجيل الحدث'}
      </button>
    </form>
  )
}
