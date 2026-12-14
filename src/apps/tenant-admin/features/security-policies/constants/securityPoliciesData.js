export const DEFAULT_SECURITY_SETTINGS = {
  minPasswordLength: 12,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  mfaForAllUsers: true,
  sessionTimeoutMinutes: 30,
  allowConcurrentSessions: false,
  maxFailedLoginAttempts: 5,
  lockoutDurationMinutes: 15,
  lastUpdated: '14 مايو 2024',
}

export function getSecurityStats(settings) {
  return [
    {
      key: 'mfa',
      label: 'MFA Status',
      value: settings.mfaForAllUsers ? 'مفعّل' : 'غير مفعّل',
      iconBg: settings.mfaForAllUsers ? 'bg-[#ECFDF5]' : 'bg-[#FFF1F2]',
      iconColor: settings.mfaForAllUsers ? 'text-[#059669]' : 'text-[#E11D48]',
      icon: 'mfa',
    },
    {
      key: 'password',
      label: 'Minimum Password Length',
      value: `${settings.minPasswordLength} حرف`,
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'password',
    },
    {
      key: 'session',
      label: 'Session Timeout',
      value: `${settings.sessionTimeoutMinutes} دقيقة`,
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'session',
    },
    {
      key: 'updated',
      label: 'Last Updated',
      value: settings.lastUpdated,
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'updated',
    },
  ]
}
