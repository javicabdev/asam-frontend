import { getGraphQLErrors, isNetworkError } from '@/lib/apollo/errors'

/**
 * Minimal shape of i18next's `t` needed here, so the helper works both with the
 * hook (`useTranslation`) and with the i18n instance outside React.
 */
export type TranslateFn = (key: string, options: { defaultValue: string }) => string

/**
 * Backend messages that deserve a specific text instead of the generic one for
 * their error code. The backend sends them in mixed Spanish/English, so they are
 * matched (case-insensitive, as a substring) and replaced by a translated text.
 */
const KNOWN_MESSAGES: ReadonlyArray<readonly [pattern: string, key: string]> = [
  ['no se puede dar de baja un socio con pagos pendientes', 'memberHasPendingPayments'],
  ['el miembro ya está dado de baja', 'memberAlreadyInactive'],
  ['member with the same key already exists', 'memberDuplicate'],
  ['family with the same number already exists', 'familyDuplicate'],
  ['duplicate family member', 'familyMemberDuplicate'],
  ['membership fee already exists for this period', 'feeDuplicate'],
  ['payment already exists', 'paymentDuplicate'],
  ['credenciales inválidas', 'invalidCredentials'],
  ['usuario inactivo', 'userInactive'],
  ['usuarios con rol user deben tener un socio asociado', 'userNeedsMember'],
  ['usuarios administradores no pueden tener socio asociado', 'adminCannotHaveMember'],
  ['documento de identidad inválido', 'invalidDocument'],
  ['password does not meet complexity requirements', 'passwordComplexity'],
  ['too many password reset requests', 'tooManyResetRequests'],
  ['email already verified', 'emailAlreadyVerified'],
  ['token has expired', 'tokenExpired'],
  ['token is expired or already used', 'tokenExpired'],
  ['token has already been used', 'tokenExpired'],
  ['invalid or expired token', 'tokenExpired'],
]

const translateIfExists = (t: TranslateFn, key: string): string | null =>
  t(`common:errors.${key}`, { defaultValue: '' }) || null

const getErrorCode = (extensions: unknown): string | null => {
  if (typeof extensions !== 'object' || extensions === null || !('code' in extensions)) {
    return null
  }
  return typeof extensions.code === 'string' ? extensions.code : null
}

/**
 * Turns any error into a message the user can read in their language.
 *
 * - Connection failures get a "check your connection" text.
 * - Backend (GraphQL) errors are translated by known message first, then by
 *   `extensions.code`. The raw backend text is never shown: it is not translated.
 * - Errors thrown by our own code keep their message (already written for the user).
 *
 * `fallback` is the already translated text to use when nothing more specific applies.
 */
export function translateError(error: unknown, t: TranslateFn, fallback?: string): string {
  const generic = fallback ?? translateIfExists(t, 'generic') ?? ''

  if (isNetworkError(error)) {
    const key = error instanceof TypeError ? 'network' : 'codes.INTERNAL_ERROR'
    return translateIfExists(t, key) ?? generic
  }

  const [graphQLError] = getGraphQLErrors(error)
  if (graphQLError) {
    const message = graphQLError.message.toLowerCase()
    const known = KNOWN_MESSAGES.find(([pattern]) => message.includes(pattern))
    const code = getErrorCode(graphQLError.extensions)

    return (
      (known && translateIfExists(t, `messages.${known[1]}`)) ||
      (code && translateIfExists(t, `codes.${code}`)) ||
      generic
    )
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return generic
}
