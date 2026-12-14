import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export function getApiErrorMessage(error, fallback = 'تعذر جلب حالة النظام.') {
  return resolveApiErrorMessage(error, fallback)
}

function unwrap(payload) {
  return payload?.data ?? payload ?? {}
}

function isHealthyStatus(value) {
  const raw = String(value ?? '').toLowerCase()
  return raw === 'ok' || raw === 'healthy' || raw === 'online' || raw === 'up'
}

function isDatabaseConnected(value) {
  const raw = String(value ?? '').toLowerCase()
  return raw === 'connected' || raw === 'ok' || raw === 'healthy' || raw === 'up'
}

function formatTimestamp(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

export function mapSystemStatusFromApi(payload) {
  const data = unwrap(payload)
  const apiOk = isHealthyStatus(data.status)
  const databaseOk = isDatabaseConnected(data.database)
  const lastCheck = formatTimestamp(data.timestamp)
  const overallOk = apiOk && databaseOk

  return {
    overall: {
      healthy: overallOk,
      badge: overallOk ? 'متصل - ONLINE' : 'خلل - OFFLINE',
      title: overallOk ? 'جميع الأنظمة تعمل بشكل طبيعي' : 'تم اكتشاف خلل في صحة النظام',
      description: overallOk
        ? 'فحص السيرفر يؤكد أن الخدمة وقاعدة البيانات متصلان.'
        : 'أحد مكونات المنصة لا يستجيب. راجع حالة API وقاعدة البيانات بالأسفل.',
    },
    services: [
      {
        key: 'api',
        name: 'خدمة API',
        metric: apiOk ? 'الحالة: سليمة' : `الحالة: ${data.status || 'متوقفة'}`,
        badge: apiOk ? 'تعمل' : 'متوقفة',
        healthy: apiOk,
        icon: 'code',
      },
      {
        key: 'database',
        name: 'قاعدة البيانات',
        metric: databaseOk ? 'الحالة: متصلة' : `الحالة: ${data.database || 'غير متصلة'}`,
        badge: databaseOk ? 'سليمة' : 'غير متصلة',
        healthy: databaseOk,
        icon: 'database',
      },
    ],
    metrics: [
      {
        key: 'api-status',
        label: 'حالة النظام',
        value: apiOk ? 'سليم' : 'غير سليم',
        icon: 'uptime',
        iconBg: apiOk ? 'bg-[rgba(20,184,166,0.1)]' : 'bg-[#FEF2F2]',
        iconColor: apiOk ? 'text-[#14B8A6]' : 'text-[#DC2626]',
      },
      {
        key: 'database',
        label: 'قاعدة البيانات',
        value: databaseOk ? 'متصلة' : 'غير متصلة',
        icon: 'shield',
        iconBg: databaseOk ? 'bg-[rgba(37,99,235,0.1)]' : 'bg-[#FEF2F2]',
        iconColor: databaseOk ? 'text-[#2563EB]' : 'text-[#DC2626]',
      },
      {
        key: 'last-check',
        label: 'آخر فحص للحالة',
        value: lastCheck,
        icon: 'gauge',
        iconBg: 'bg-[rgba(245,158,11,0.1)]',
        iconColor: 'text-[#F59E0B]',
      },
    ],
    availabilityRows: [
      {
        id: 'api',
        service: 'خدمة API',
        status: apiOk ? 'مستقرة' : 'متوقفة',
        healthy: apiOk,
        availability: '—',
        lastCheck,
      },
      {
        id: 'database',
        service: 'قاعدة البيانات',
        status: databaseOk ? 'مستقرة' : 'غير متصلة',
        healthy: databaseOk,
        availability: '—',
        lastCheck,
      },
    ],
    dashboardItems: [
      {
        id: 'api',
        label: 'حالة API',
        value: apiOk ? 'متصل' : 'متوقف',
        healthy: apiOk,
      },
      {
        id: 'database',
        label: 'حالة قاعدة البيانات',
        value: databaseOk ? 'سليم' : 'غير متصل',
        healthy: databaseOk,
      },
      {
        id: 'health',
        label: 'صحة النظام العام',
        value: overallOk ? 'سليم' : 'خلل',
        healthy: overallOk,
      },
    ],
    raw: data,
  }
}
