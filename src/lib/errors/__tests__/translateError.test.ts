import { describe, it, expect } from 'vitest'
import { CombinedGraphQLErrors } from '@apollo/client'
import { translateError, type TranslateFn } from '../translateError'
import es from '@/lib/i18n/locales/es/common.json'
import fr from '@/lib/i18n/locales/fr/common.json'
import wo from '@/lib/i18n/locales/wo/common.json'

type Tree = { [key: string]: string | Tree }

const makeT =
  (resources: Tree): TranslateFn =>
  (key, { defaultValue }) => {
    const value = key
      .replace('common:', '')
      .split('.')
      .reduce<string | Tree | undefined>(
        (node, part) => (typeof node === 'object' ? node[part] : undefined),
        resources
      )
    return typeof value === 'string' ? value : defaultValue
  }

const t = makeT(es)

const graphQLError = (message: string, code?: string) =>
  new CombinedGraphQLErrors({
    errors: [{ message, extensions: code ? { code } : undefined }],
  })

describe('translateError', () => {
  it('translates a backend error by its code instead of showing the raw message', () => {
    const message = translateError(graphQLError('invalid transaction type', 'VALIDATION_FAILED'), t)

    expect(message).toBe(es.errors.codes.VALIDATION_FAILED)
  })

  it('prefers the specific text of a known backend message over its code', () => {
    const error = graphQLError(
      'INVALID_OPERATION: no se puede dar de baja un socio con pagos pendientes',
      'INVALID_OPERATION'
    )

    expect(translateError(error, t)).toBe(es.errors.messages.memberHasPendingPayments)
    expect(translateError(error, makeT(fr))).toBe(fr.errors.messages.memberHasPendingPayments)
    expect(translateError(error, makeT(wo))).toBe(wo.errors.messages.memberHasPendingPayments)
  })

  it('uses the fallback for a backend error with an unknown code', () => {
    expect(translateError(graphQLError('boom', 'SOMETHING_NEW'), t, 'No se pudo guardar')).toBe(
      'No se pudo guardar'
    )
    expect(translateError(graphQLError('boom'), t)).toBe(es.errors.generic)
  })

  it('explains connection failures', () => {
    expect(translateError(new TypeError('Failed to fetch'), t)).toBe(es.errors.network)
  })

  it('keeps the message of errors thrown by our own code', () => {
    expect(translateError(new Error('El socio no tiene familia'), t)).toBe('El socio no tiene familia')
  })

  it('falls back to the generic text for values that are not errors', () => {
    expect(translateError(undefined, t)).toBe(es.errors.generic)
    expect(translateError('nope', t, 'Algo falló')).toBe('Algo falló')
  })
})
