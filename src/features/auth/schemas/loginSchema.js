import { z } from 'zod'
import { t } from '@/common/i18n/t.js'

export function getLoginSchema() {
  return z.object({
    email: z
      .string()
      .min(1, t('auth.emailRequired'))
      .email(t('auth.emailInvalid')),
    password: z
      .string()
      .min(1, t('auth.passwordRequired'))
      .min(6, t('auth.passwordMin6')),
    rememberMe: z.boolean().optional().default(false),
  })
}

export const loginSchema = {
  safeParse: (data) => getLoginSchema().safeParse(data),
}
