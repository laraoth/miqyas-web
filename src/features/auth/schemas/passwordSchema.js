import { z } from 'zod'
import { t } from '@/common/i18n/t.js'

function emailField() {
  return z
    .string()
    .min(1, t('auth.emailRequired'))
    .email(t('auth.emailInvalid'))
}

function passwordField() {
  return z
    .string()
    .min(1, t('auth.passwordRequired'))
    .min(8, t('auth.passwordMin8'))
}

export function getForgotPasswordSchema() {
  return z.object({
    email: emailField(),
  })
}

export function getResetPasswordSchema() {
  return z
    .object({
      email: emailField(),
      token: z.string().min(1, t('auth.tokenInvalid')),
      password: passwordField(),
      passwordConfirmation: z.string().min(1, t('auth.confirmRequired')),
    })
    .refine((data) => data.password === data.passwordConfirmation, {
      message: t('auth.passwordMismatch'),
      path: ['passwordConfirmation'],
    })
}

export function getAcceptInviteSchema() {
  return getResetPasswordSchema()
}

export const forgotPasswordSchema = {
  safeParse: (data) => getForgotPasswordSchema().safeParse(data),
}

export const resetPasswordSchema = {
  safeParse: (data) => getResetPasswordSchema().safeParse(data),
}

export const acceptInviteSchema = {
  safeParse: (data) => getAcceptInviteSchema().safeParse(data),
}
