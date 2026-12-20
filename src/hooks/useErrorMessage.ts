import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { translateError } from '@/lib/errors/translateError'

/**
 * Returns a function that turns any error into a message in the user's language.
 * See `translateError` for the rules.
 */
export const useErrorMessage = () => {
  const { t } = useTranslation('common')

  return useCallback(
    (error: unknown, fallback?: string): string => translateError(error, t, fallback),
    [t]
  )
}
