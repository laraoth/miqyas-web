/**
 * Normalizes API error payloads into a user-facing message.
 */
export function getApiErrorMessage(
  error,
  fallback = 'حدث خطأ غير متوقع، يرجى المحاولة لاحقاً',
) {
  const data = error?.response?.data

  if (typeof data === 'string') return data
  if (data?.message) return data.message
  if (data?.error) return data.error

  if (data?.errors && typeof data.errors === 'object') {
    const firstKey = Object.keys(data.errors)[0]
    const firstError = data.errors[firstKey]
    if (Array.isArray(firstError) && firstError[0]) return firstError[0]
    if (typeof firstError === 'string') return firstError
  }

  if (error?.message) return error.message

  return fallback
}
