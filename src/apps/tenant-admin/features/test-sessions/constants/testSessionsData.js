export const SESSION_STATUS_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'active', label: 'نشطة' },
  { value: 'suspended', label: 'معلّقة' },
  { value: 'completed', label: 'مكتملة' },
  { value: 'terminated', label: 'منتهية' },
]

export const EXAM_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الاختبارات' },
  { id: 'ethics-2024', label: 'أخلاقيات العمل المتقدمة 2024' },
  { id: 'risk-q1', label: 'تقييم المخاطر - الربع الأول' },
  { id: 'compliance-annual', label: 'الامتثال التنظيمي السنوي' },
  { id: 'leadership-skills', label: 'مهارات القيادة الإدارية' },
  { id: 'cyber-security', label: 'الأمن السيبراني للموظفين' },
]

export const PROCTOR_EVENT_TYPES = {
  app_backgrounded: { label: 'التطبيق في الخلفية', severity: 'warning' },
  app_returned: { label: 'العودة للتطبيق', severity: 'info' },
  multi_window_detected: { label: 'نوافذ متعددة', severity: 'warning' },
  rooted_device_detected: { label: 'جهاز مكسور الحماية', severity: 'high' },
  emulator_detected: { label: 'محاكي مكتشف', severity: 'high' },
  debugger_detected: { label: 'أداة تصحيح مكتشفة', severity: 'high' },
  tab_switch: { label: 'تبديل نافذة', severity: 'warning' },
  face_absence: { label: 'غياب الوجه', severity: 'high' },
  multiple_faces: { label: 'وجوه متعددة', severity: 'high' },
  audio_detected: { label: 'صوت مكتشف', severity: 'warning' },
  idle: { label: 'عدم نشاط', severity: 'info' },
  connection_lost: { label: 'انقطاع الاتصال', severity: 'warning' },
  screen_share: { label: 'محاولة مشاركة الشاشة', severity: 'high' },
  session_start: { label: 'بدء الجلسة', severity: 'info' },
  session_end: { label: 'انتهاء الجلسة', severity: 'info' },
}

export const INGEST_PROCTOR_EVENT_TYPES = [
  'app_backgrounded',
  'app_returned',
  'multi_window_detected',
  'rooted_device_detected',
  'emulator_detected',
  'debugger_detected',
]

export const PROCTOR_EVENT_SEVERITY_OPTIONS = [
  { value: 'info', label: 'معلومة' },
  { value: 'warning', label: 'تحذير' },
  { value: 'critical', label: 'حرج' },
]

export function getDefaultIngestSeverity(eventType) {
  const uiSeverity = PROCTOR_EVENT_TYPES[eventType]?.severity ?? 'info'
  return uiSeverity === 'high' ? 'critical' : uiSeverity
}

export const MONITORING_STATUS_STYLES = {
  normal: {
    label: 'طبيعية',
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    text: 'text-[#047857]',
    dot: 'bg-[#10B981]',
    description: 'لا توجد مخالفات تستدعي التدخل.',
  },
  needs_review: {
    label: 'تحتاج مراجعة',
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    text: 'text-[#B45309]',
    dot: 'bg-[#F59E0B]',
    description: 'تم رصد أحداث تستدعي مراجعة المراقب.',
  },
  high_risk: {
    label: 'عالية الخطورة',
    bg: 'bg-[#FFF1F2]',
    border: 'border-[#FECDD3]',
    text: 'text-[#BE123C]',
    dot: 'bg-[#EF4444]',
    description: 'مخالفات متكررة — يُنصح بإنهاء الجلسة.',
  },
}

export const TEST_SESSIONS_TABLE_DATA = [
  {
    id: 'ses-001',
    userId: 'ahmed',
    userName: 'أحمد العتيبي',
    userEmail: 'ahmed.o@eae-engine.com',
    assessmentId: 'ethics-2024',
    assessmentName: 'أخلاقيات العمل المتقدمة 2024',
    startedAt: '18 يونيو 2026 — 09:15',
    endedAt: null,
    duration: '45 دقيقة',
    status: 'active',
    eventCount: 8,
    violationCount: 0,
    monitoringStatus: 'normal',
  },
  {
    id: 'ses-002',
    userId: 'sara',
    userName: 'سارة الشمري',
    userEmail: 'sara.s@eae-engine.com',
    assessmentId: 'risk-q1',
    assessmentName: 'تقييم المخاطر - الربع الأول',
    startedAt: '17 يونيو 2026 — 14:30',
    endedAt: '17 يونيو 2026 — 15:32',
    duration: '62 دقيقة',
    status: 'completed',
    eventCount: 3,
    violationCount: 0,
    monitoringStatus: 'normal',
  },
  {
    id: 'ses-003',
    userId: 'faisal',
    userName: 'فيصل الحربي',
    userEmail: 'faisal.h@eae-engine.com',
    assessmentId: 'leadership-skills',
    assessmentName: 'مهارات القيادة الإدارية',
    startedAt: '17 يونيو 2026 — 10:00',
    endedAt: '17 يونيو 2026 — 10:28',
    duration: '28 دقيقة',
    status: 'terminated',
    eventCount: 12,
    violationCount: 4,
    monitoringStatus: 'high_risk',
  },
  {
    id: 'ses-004',
    userId: 'noura',
    userName: 'نورة القحطاني',
    userEmail: 'noura.q@eae-engine.com',
    assessmentId: 'cyber-security',
    assessmentName: 'الأمن السيبراني للموظفين',
    startedAt: '18 يونيو 2026 — 11:45',
    endedAt: null,
    duration: '15 دقيقة',
    status: 'active',
    eventCount: 5,
    violationCount: 1,
    monitoringStatus: 'needs_review',
  },
  {
    id: 'ses-005',
    userId: 'ahmed',
    userName: 'أحمد العتيبي',
    userEmail: 'ahmed.o@eae-engine.com',
    assessmentId: 'compliance-annual',
    assessmentName: 'الامتثال التنظيمي السنوي',
    startedAt: '16 يونيو 2026 — 08:00',
    endedAt: '16 يونيو 2026 — 09:30',
    duration: '90 دقيقة',
    status: 'completed',
    eventCount: 2,
    violationCount: 0,
    monitoringStatus: 'normal',
  },
  {
    id: 'ses-006',
    userId: 'sara',
    userName: 'سارة الشمري',
    userEmail: 'sara.s@eae-engine.com',
    assessmentId: 'ethics-2024',
    assessmentName: 'أخلاقيات العمل المتقدمة 2024',
    startedAt: '15 يونيو 2026 — 16:20',
    endedAt: '15 يونيو 2026 — 16:55',
    duration: '35 دقيقة',
    status: 'terminated',
    eventCount: 15,
    violationCount: 6,
    monitoringStatus: 'high_risk',
  },
]

export const PROCTOR_EVENTS_BY_SESSION = {
  'ses-001': [
    { id: 'ev-001-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '09:15:02' },
    { id: 'ev-001-2', type: 'idle', description: 'عدم نشاط لمدة 30 ثانية', time: '09:22:18' },
    { id: 'ev-001-3', type: 'tab_switch', description: 'محاولة التبديل إلى نافذة أخرى', time: '09:28:45' },
    { id: 'ev-001-4', type: 'idle', description: 'عودة إلى النشاط', time: '09:29:01' },
  ],
  'ses-002': [
    { id: 'ev-002-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '14:30:00' },
    { id: 'ev-002-2', type: 'idle', description: 'عدم نشاط لمدة 45 ثانية', time: '14:45:12' },
    { id: 'ev-002-3', type: 'session_end', description: 'أكمل المستخدم الاختبار بنجاح', time: '15:32:00' },
  ],
  'ses-003': [
    { id: 'ev-003-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '10:00:00' },
    { id: 'ev-003-2', type: 'tab_switch', description: 'تبديل متكرر للنوافذ (3 مرات)', time: '10:05:22' },
    { id: 'ev-003-3', type: 'face_absence', description: 'لم يُكتشف وجه المستخدم', time: '10:08:15' },
    { id: 'ev-003-4', type: 'multiple_faces', description: 'اكتُشف أكثر من وجه في الإطار', time: '10:12:40' },
    { id: 'ev-003-5', type: 'audio_detected', description: 'صوت محادثة في الخلفية', time: '10:18:05' },
    { id: 'ev-003-6', type: 'screen_share', description: 'محاولة تفعيل مشاركة الشاشة', time: '10:22:30' },
  ],
  'ses-004': [
    { id: 'ev-004-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '11:45:00' },
    { id: 'ev-004-2', type: 'connection_lost', description: 'انقطاع مؤقت في الاتصال', time: '11:48:33' },
    { id: 'ev-004-3', type: 'tab_switch', description: 'محاولة التبديل إلى نافذة أخرى', time: '11:52:10' },
    { id: 'ev-004-4', type: 'face_absence', description: 'غياب الوجه لمدة 15 ثانية', time: '11:55:44' },
  ],
  'ses-005': [
    { id: 'ev-005-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '08:00:00' },
    { id: 'ev-005-2', type: 'session_end', description: 'أكمل المستخدم الاختبار بنجاح', time: '09:30:00' },
  ],
  'ses-006': [
    { id: 'ev-006-1', type: 'session_start', description: 'بدأ المستخدم الاختبار', time: '16:20:00' },
    { id: 'ev-006-2', type: 'tab_switch', description: 'تبديل النافذة — مخالفة 1', time: '16:25:10' },
    { id: 'ev-006-3', type: 'tab_switch', description: 'تبديل النافذة — مخالفة 2', time: '16:28:45' },
    { id: 'ev-006-4', type: 'multiple_faces', description: 'وجوه متعددة في الإطار', time: '16:32:00' },
    { id: 'ev-006-5', type: 'audio_detected', description: 'صوت مكتشف في البيئة', time: '16:38:22' },
    { id: 'ev-006-6', type: 'face_absence', description: 'غياب الوجه — مخالفة 3', time: '16:42:15' },
    { id: 'ev-006-7', type: 'screen_share', description: 'محاولة مشاركة الشاشة', time: '16:48:00' },
  ],
}

export function getSessionStatusLabel(status) {
  const labels = {
    active: 'نشطة',
    suspended: 'معلّقة',
    completed: 'مكتملة',
    terminated: 'منتهية',
  }
  return labels[status] ?? status
}

export function getProctorEventLabel(type) {
  return PROCTOR_EVENT_TYPES[type]?.label ?? type
}

export function getProctorEventSeverity(type) {
  return PROCTOR_EVENT_TYPES[type]?.severity ?? 'info'
}

export function getMonitoringStatusLabel(status) {
  return MONITORING_STATUS_STYLES[status]?.label ?? status
}

export function getSessionEvents(sessionId) {
  return PROCTOR_EVENTS_BY_SESSION[sessionId] ?? []
}
