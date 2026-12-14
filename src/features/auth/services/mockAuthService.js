import { MOCK_USERS } from '../constants/mockUsers.js'

const MOCK_LOGIN_DELAY_MS = 300

const INVALID_CREDENTIALS_MESSAGE =
  'بيانات الدخول غير صحيحة. يرجى التحقق من البريد الإلكتروني وكلمة المرور.'

function createAuthServiceError(message) {
  return {
    response: {
      data: {
        message,
      },
    },
  }
}

function findMockUser(email, password) {
  const normalizedEmail = email.trim().toLowerCase()

  return MOCK_USERS.find(
    (account) =>
      account.email.toLowerCase() === normalizedEmail &&
      account.password === password,
  )
}

function toLoginResult(account) {
  return {
    token: account.token,
    user: account.user,
    permissions: account.permissions,
    requiresMfa: false,
    mfaToken: null,
  }
}

export async function mockLogin(credentials) {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LOGIN_DELAY_MS))

  const account = findMockUser(credentials.email, credentials.password)

  if (!account) {
    throw createAuthServiceError(INVALID_CREDENTIALS_MESSAGE)
  }

  return toLoginResult(account)
}
