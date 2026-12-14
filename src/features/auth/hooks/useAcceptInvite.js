import { useCallback, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { bootstrapTenantIdentity } from '@/features/identity/services/identityService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { isMockAuthEnabled } from '../constants/mockUsers.js'
import { resolvePostLoginRedirect } from '../constants/authTypes.js'
import { getAuthApiErrorMessage } from '../mappers/authMapper.js'
import { acceptInviteSchema } from '../schemas/passwordSchema.js'
import { acceptInvite } from '../services/authService.js'

function mapFieldErrors(issues) {
  return issues.reduce((acc, issue) => {
    const field = issue.path[0]
    if (field && !acc[field]) {
      acc[field] = issue.message
    }
    return acc
  }, {})
}

export function useAcceptInvite() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const setAuth = useAuthStore((state) => state.setAuth)

  const initialValues = useMemo(
    () => ({
      email: searchParams.get('email') ?? '',
      token: searchParams.get('token') ?? '',
      password: '',
      passwordConfirmation: '',
    }),
    [searchParams],
  )

  const [form, setForm] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const updateField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setApiError('')
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault()
      setApiError('')
      setFieldErrors({})

      const parsed = acceptInviteSchema.safeParse(form)

      if (!parsed.success) {
        setFieldErrors(mapFieldErrors(parsed.error.issues))
        return
      }

      setIsLoading(true)

      try {
        const result = await acceptInvite(parsed.data)

        if (!result.token) {
          setApiError('تعذر تفعيل الحساب. يرجى المحاولة مرة أخرى.')
          return
        }

        useAuthStore.getState().setToken(result.token)

        let authUser = result.user
        let permissions = []

        if (!isMockAuthEnabled()) {
          try {
            const identity = await bootstrapTenantIdentity(result.user)
            authUser = {
              ...identity.user,
              roles: identity.roles,
            }
            permissions = identity.permissions
          } catch (identityError) {
            if (import.meta.env.DEV) {
              console.warn('[Auth] Identity bootstrap failed after invite', identityError)
            }
          }
        }

        setAuth({
          user: authUser,
          token: result.token,
          permissions,
        })

        navigate(resolvePostLoginRedirect(authUser), { replace: true })
      } catch (error) {
        setApiError(
          getAuthApiErrorMessage(
            error,
            'تعذر قبول الدعوة. تأكد من صحة الرابط أو تواصل مع المسؤول.',
          ),
        )
      } finally {
        setIsLoading(false)
      }
    },
    [form, navigate, setAuth],
  )

  return {
    form,
    fieldErrors,
    apiError,
    isLoading,
    updateField,
    handleSubmit,
  }
}
