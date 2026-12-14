import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { t } from '@/common/i18n/t.js'
import { bootstrapTenantIdentity } from '@/features/identity/services/identityService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { isMockAuthEnabled } from '../constants/mockUsers.js'
import { resolvePostLoginRedirect } from '../constants/authTypes.js'
import { loginSchema } from '../schemas/loginSchema.js'
import { getAuthApiErrorMessage } from '../mappers/authMapper.js'
import {
  clearRememberedEmail,
  getRememberedEmail,
  login as loginRequest,
  saveRememberedEmail,
} from '../services/authService.js'

const initialForm = {
  email: getRememberedEmail(),
  password: '',
  rememberMe: Boolean(getRememberedEmail()),
}

function mapFieldErrors(issues) {
  return issues.reduce((acc, issue) => {
    const field = issue.path[0]
    if (field && !acc[field]) {
      acc[field] = issue.message
    }
    return acc
  }, {})
}

function getLoginErrorMessage(error) {
  if (!error?.response) {
    return t('auth.serverUnreachable')
  }

  return getAuthApiErrorMessage(error, t('auth.loginFailed'))
}

export function useLogin() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const [form, setForm] = useState(initialForm)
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

      const parsed = loginSchema.safeParse(form)

      if (!parsed.success) {
        setFieldErrors(mapFieldErrors(parsed.error.issues))
        return
      }

      setIsLoading(true)

      try {
        const { email, password, rememberMe } = parsed.data
        const result = await loginRequest({ email, password })

        if (result.requiresMfa) {
          setApiError('المصادقة الثنائية مطلوبة — سيتم تفعيلها قريباً.')
          return
        }

        if (!result.token) {
          setApiError(t('auth.loginFailed'))
          return
        }

        if (rememberMe) {
          saveRememberedEmail(email)
        } else {
          clearRememberedEmail()
        }

        useAuthStore.getState().setToken(result.token)

        let authUser = result.user
        let permissions = result.permissions ?? []

        const isTenantUser =
          result.scope === 'tenant' || result.user?.scope === 'tenant'

        if (isTenantUser && !isMockAuthEnabled()) {
          try {
            const identity = await bootstrapTenantIdentity(result.user)
            authUser = {
              ...identity.user,
              roles: identity.roles,
            }
            permissions = identity.permissions
          } catch (identityError) {
            if (import.meta.env.DEV) {
              console.warn('[Auth] Identity bootstrap failed', identityError)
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
        if (import.meta.env.DEV) {
          console.error('[Auth] ✗ Login failed', error)
        }

        setApiError(getLoginErrorMessage(error))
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
