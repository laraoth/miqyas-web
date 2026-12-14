export const VIOLATION_TYPE_FORM_OPTIONS = [
  { value: 'tab_switch', label: 'تبديل نافذة' },
  { value: 'face_absence', label: 'غياب الوجه' },
  { value: 'multiple_faces', label: 'وجوه متعددة' },
  { value: 'audio_detected', label: 'صوت مكتشف' },
  { value: 'screen_share', label: 'مشاركة الشاشة' },
  { value: 'connection_lost', label: 'انقطاع الاتصال' },
]

export const PENALTY_TYPE_OPTIONS = [
  { value: 'warning', label: 'إنذار' },
  { value: 'points', label: 'خصم نقاط' },
  { value: 'session_terminate', label: 'إنهاء الجلسة' },
  { value: 'exam_invalidate', label: 'إبطال الاختبار' },
  { value: 'ban', label: 'حظر مؤقت' },
]

export const RULE_STATUS_OPTIONS = [
  { value: 'active', label: 'نشط' },
  { value: 'inactive', label: 'غير نشط' },
]

export function getViolationTypeLabel(type) {
  return VIOLATION_TYPE_FORM_OPTIONS.find((option) => option.value === type)?.label ?? type
}

export function getPenaltyTypeLabel(type) {
  return PENALTY_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type
}

export function getRuleStatusLabel(status) {
  return status === 'active' ? 'نشط' : 'غير نشط'
}

export function formatPenaltyLabel(penaltyType, points) {
  const typeLabel = getPenaltyTypeLabel(penaltyType)
  if (penaltyType === 'points' && points > 0) {
    return `خصم ${points} نقاط`
  }
  return typeLabel
}
