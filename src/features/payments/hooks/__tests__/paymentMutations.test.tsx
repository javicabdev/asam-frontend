import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { createApolloTestClient } from '@/test/apolloTestClient'
import { useConfirmPayment } from '../useConfirmPayment'
import { useCancelPayment } from '../useCancelPayment'
import { usePaymentForm } from '../usePaymentForm'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'es' } }),
}))

const confirmedPayment = {
  __typename: 'Payment',
  id: '42',
  amount: 30,
  payment_date: '2026-03-01T10:00:00Z',
  status: 'PAID',
  payment_method: 'CASH',
  notes: null,
  member: { __typename: 'Member', miembro_id: '7', numero_socio: 'B00007', nombre: 'Awa', apellidos: 'Diop' },
}

describe('useConfirmPayment', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  it('sends the payment id, method, date, notes and amount to the backend', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { confirmPayment: confirmedPayment },
    }))
    const { result } = renderHook(() => useConfirmPayment(), { wrapper })

    const payment = await act(() =>
      result.current.confirmPayment('42', 'CASH', '2026-03-01T10:00:00Z', 'Paid at the office', 25)
    )

    expect(variablesOf('ConfirmPayment')).toEqual({
      id: '42',
      paymentMethod: 'CASH',
      paymentDate: '2026-03-01T10:00:00Z',
      notes: 'Paid at the office',
      amount: 25,
    })
    expect(payment?.status).toBe('PAID')
  })

  it('leaves out the optional fields that were not filled in', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { confirmPayment: confirmedPayment },
    }))
    const { result } = renderHook(() => useConfirmPayment(), { wrapper })

    await act(() => result.current.confirmPayment('42', 'TRANSFER', null, '', null))

    expect(variablesOf('ConfirmPayment')).toEqual({ id: '42', paymentMethod: 'TRANSFER' })
  })

  it('returns null when the backend rejects the confirmation', async () => {
    const { wrapper } = createApolloTestClient(() => ({
      errors: [{ message: 'payment already paid', extensions: { code: 'INVALID_OPERATION' } }],
    }))
    const { result } = renderHook(() => useConfirmPayment(), { wrapper })

    const payment = await act(() => result.current.confirmPayment('42', 'CASH'))

    expect(payment).toBeNull()
  })

  it('returns null when there is no connection', async () => {
    const { wrapper } = createApolloTestClient(() => new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useConfirmPayment(), { wrapper })

    const payment = await act(() => result.current.confirmPayment('42', 'CASH'))

    expect(payment).toBeNull()
  })
})

describe('useCancelPayment', () => {
  it('sends the payment id and the reason and reports success', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { cancelPayment: { __typename: 'MutationResponse', success: true, message: null, error: null } },
    }))
    const { result } = renderHook(() => useCancelPayment(), { wrapper })

    const outcome = await act(() => result.current.cancelPayment('42', 'Duplicated fee'))

    expect(variablesOf('CancelPayment')).toEqual({ id: '42', reason: 'Duplicated fee' })
    expect(outcome).toEqual({ ok: true })
  })

  it('reports the backend reason when it answers success false', async () => {
    const { wrapper } = createApolloTestClient(() => ({
      data: {
        cancelPayment: { __typename: 'MutationResponse', success: false, message: null, error: 'already paid' },
      },
    }))
    const { result } = renderHook(() => useCancelPayment(), { wrapper })

    const outcome = await act(() => result.current.cancelPayment('42', 'Mistake'))

    expect(outcome).toEqual({ ok: false, message: 'already paid' })
  })

  it('reports a translated message when the request fails', async () => {
    const { wrapper } = createApolloTestClient(() => new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useCancelPayment(), { wrapper })

    const outcome = await act(() => result.current.cancelPayment('42', 'Mistake'))

    expect(outcome).toEqual({ ok: false, message: 'common:errors.network' })
  })
})

describe('usePaymentForm', () => {
  const formData = {
    payment_method: 'CASH',
    payment_date: '2026-03-01T10:00:00.000Z',
    notes: '  first fee  ',
    amount: 30,
  }

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.spyOn(console, 'log').mockImplementation(() => undefined)
  })

  it('confirms the pending payment with the form data and calls onSuccess', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { confirmPayment: confirmedPayment },
    }))
    const onSuccess = vi.fn()
    const { result } = renderHook(
      () => usePaymentForm({ memberId: '7', pendingPaymentId: '42', isFamily: false, onSuccess }),
      { wrapper }
    )

    await act(() => result.current.handleSubmit(formData))

    expect(variablesOf('ConfirmPayment')).toEqual({
      id: '42',
      paymentMethod: 'CASH',
      paymentDate: '2026-03-01T10:00:00.000Z',
      notes: 'first fee',
      amount: 30,
    })
    expect(onSuccess).toHaveBeenCalledWith(expect.objectContaining({ id: '42', status: 'PAID' }))
    expect(result.current.error).toBeNull()
  })

  it('shows an error and does not call onSuccess when the confirmation fails', async () => {
    const { wrapper } = createApolloTestClient(() => new TypeError('Failed to fetch'))
    const onSuccess = vi.fn()
    const { result } = renderHook(
      () => usePaymentForm({ memberId: '7', pendingPaymentId: '42', isFamily: false, onSuccess }),
      { wrapper }
    )

    const payment = await act(() => result.current.handleSubmit(formData))

    expect(payment).toBeNull()
    expect(onSuccess).not.toHaveBeenCalled()
    expect(result.current.error).toBeTruthy()
  })
})
