import { useCallback, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getAuthApiErrorMessage } from '../mappers/authMapper.js'
import { resetPasswordSchema } from '../schemas/passwordSchema.js'
import { resetPassword } from '../services/authService.js'

function mapFieldErrors(issues) {
  return issues.reduce((acc, issue) => {
    const field = issue.path[0]
    if (field && !acc[field]) {
      acc[field] = issue.message
    }
    return acc
  }, {})
}

export function useResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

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
  const [isSuccess, setIsSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const missingToken = !initialValues.token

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

      const parsed = resetPasswordSchema.safeParse(form)

      if (!parsed.success) {
        setFieldErrors(mapFieldErrors(parsed.error.issues))
        return
      }

      setIsLoading(true)

      try {
        await resetPassword(parsed.data)
        setIsSuccess(true)
        setTimeout(() => navigate('/login', { replace: true }), 2500)
      } catch (error) {
        setApiError(
          getAuthApiErrorMessage(
            error,
            'تعذر إعادة تعيين كلمة المرور. تأكد من صحة الرابط أو اطلب رابطاً جديداً.',
          ),
        )
      } finally {
        setIsLoading(false)
      }
    },
    [form, navigate],
  )

  return {
    form,
    fieldErrors,
    apiError,
    isSuccess,
    isLoading,
    missingToken,
    updateField,
    handleSubmit,
  }
}
