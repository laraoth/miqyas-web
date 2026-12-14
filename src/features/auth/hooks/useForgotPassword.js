import { useCallback, useState } from 'react'
import { getAuthApiErrorMessage } from '../mappers/authMapper.js'
import { forgotPasswordSchema } from '../schemas/passwordSchema.js'
import { forgotPassword } from '../services/authService.js'

const FORGOT_PASSWORD_FALLBACK_ERROR =
  'تعذر إرسال رابط استعادة كلمة المرور. تحقق من البريد ثم حاول مرة أخرى.'

const DEV_MAILPIT_HINT =
  'في بيئة التطوير، الرسالة لا تُرسل لبريد حقيقي — افتح Mailpit على http://localhost:8025 لقراءة الرابط والتوكن.'

function mapFieldErrors(issues) {
  return issues.reduce((acc, issue) => {
    const field = issue.path[0]
    if (field && !acc[field]) {
      acc[field] = issue.message
    }
    return acc
  }, {})
}

export function useForgotPassword() {
  const [form, setForm] = useState({ email: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [devMailHint, setDevMailHint] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const updateField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
    setApiError('')
    setSuccessMessage('')
    setDevMailHint('')
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault()
      setApiError('')
      setSuccessMessage('')
      setDevMailHint('')
      setFieldErrors({})

      const parsed = forgotPasswordSchema.safeParse(form)

      if (!parsed.success) {
        setFieldErrors(mapFieldErrors(parsed.error.issues))
        return
      }

      setIsLoading(true)

      try {
        const result = await forgotPassword(parsed.data)
        setSuccessMessage(result.message)
        if (import.meta.env.DEV) {
          setDevMailHint(DEV_MAILPIT_HINT)
        }
        setForm({ email: '' })
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error('[Auth] Forgot password failed', error)
        }

        setApiError(
          getAuthApiErrorMessage(error, FORGOT_PASSWORD_FALLBACK_ERROR),
        )
      } finally {
        setIsLoading(false)
      }
    },
    [form],
  )

  return {
    form,
    fieldErrors,
    apiError,
    successMessage,
    devMailHint,
    isLoading,
    updateField,
    handleSubmit,
  }
}
