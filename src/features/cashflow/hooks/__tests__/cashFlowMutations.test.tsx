import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { createApolloTestClient } from '@/test/apolloTestClient'
import { useCreateCashFlow } from '../useCreateCashFlow'
import { useUpdateCashFlow } from '../useUpdateCashFlow'
import { useDeleteCashFlow } from '../useDeleteCashFlow'
import { useBalance } from '../useBalance'
import { OperationType } from '../../types'

const enqueueSnackbar = vi.fn()

vi.mock('notistack', () => ({
  useSnackbar: () => ({ enqueueSnackbar }),
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'es' } }),
}))

const savedTransaction = {
  __typename: 'CashFlow',
  id: '9',
  date: '2026-03-01T10:00:00Z',
  operation_type: 'GASTO_REPATRIACION',
  amount: -1500,
  detail: 'Repatriation',
  running_balance: 500,
  created_at: '2026-03-01T10:00:00Z',
  member: null,
  payment: null,
}

const input = {
  date: '2026-03-01T10:00:00Z',
  operationType: OperationType.GASTO_REPATRIACION,
  amount: -1500,
  detail: 'Repatriation',
  memberId: '7',
}

describe('cash flow mutations', () => {
  beforeEach(() => {
    enqueueSnackbar.mockReset()
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  })

  it('creates a transaction with the backend field names and notifies success', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { createCashFlow: savedTransaction },
    }))
    const { result } = renderHook(() => useCreateCashFlow(), { wrapper })

    await act(() => result.current.createCashFlow(input))

    expect(variablesOf('CreateCashFlow')).toEqual({
      input: {
        date: '2026-03-01T10:00:00Z',
        operation_type: 'GASTO_REPATRIACION',
        amount: -1500,
        detail: 'Repatriation',
        member_id: '7',
      },
    })
    expect(enqueueSnackbar).toHaveBeenCalledWith('success.created', { variant: 'success' })
  })

  it('sends no member when the transaction has none', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { createCashFlow: savedTransaction },
    }))
    const { result } = renderHook(() => useCreateCashFlow(), { wrapper })

    await act(() => result.current.createCashFlow({ ...input, memberId: null }))

    const sent = variablesOf('CreateCashFlow') as { input: Record<string, unknown> }
    expect(sent.input.member_id).toBeUndefined()
  })

  it('shows an error and no success when the backend rejects the transaction', async () => {
    const { wrapper } = createApolloTestClient(() => ({
      errors: [{ message: 'boom', extensions: { code: 'INSUFFICIENT_FUNDS' } }],
    }))
    const { result } = renderHook(() => useCreateCashFlow(), { wrapper })

    await act(() => result.current.createCashFlow(input).catch(() => undefined))

    expect(enqueueSnackbar).toHaveBeenCalledTimes(1)
    expect(enqueueSnackbar).toHaveBeenCalledWith('common:errors.codes.INSUFFICIENT_FUNDS', { variant: 'error' })
  })

  it('updates a transaction by id and notifies success', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { updateCashFlow: savedTransaction },
    }))
    const { result } = renderHook(() => useUpdateCashFlow(), { wrapper })

    await act(() => result.current.updateCashFlow({ id: '9', ...input, amount: -1600 }))

    expect(variablesOf('UpdateCashFlow')).toEqual({
      id: '9',
      input: {
        date: '2026-03-01T10:00:00Z',
        operation_type: 'GASTO_REPATRIACION',
        amount: -1600,
        detail: 'Repatriation',
        member_id: '7',
      },
    })
    expect(enqueueSnackbar).toHaveBeenCalledWith('success.updated', { variant: 'success' })
  })

  it('deletes a transaction by id and notifies success', async () => {
    const { wrapper, variablesOf } = createApolloTestClient(() => ({
      data: { deleteCashFlow: { __typename: 'MutationResponse', success: true, message: null } },
    }))
    const { result } = renderHook(() => useDeleteCashFlow(), { wrapper })

    await act(() => result.current.deleteCashFlow('9'))

    expect(variablesOf('DeleteCashFlow')).toEqual({ id: '9' })
    expect(enqueueSnackbar).toHaveBeenCalledWith('success.deleted', { variant: 'success' })
  })

  it('shows an error when deleting fails for lack of connection', async () => {
    const { wrapper } = createApolloTestClient(() => new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useDeleteCashFlow(), { wrapper })

    await act(() => result.current.deleteCashFlow('9').catch(() => undefined))

    expect(enqueueSnackbar).toHaveBeenCalledWith('common:errors.network', { variant: 'error' })
  })
})

describe('useBalance', () => {
  it('shows zeros until the balance arrives, then the backend totals', async () => {
    const { wrapper } = createApolloTestClient(() => ({
      data: {
        cashFlowBalance: {
          __typename: 'CashFlowBalance',
          totalIncome: 2000,
          totalExpenses: 1500,
          currentBalance: 500,
        },
      },
    }))
    const { result } = renderHook(() => useBalance(), { wrapper })

    expect(result.current.balance).toEqual({ totalIncome: 0, totalExpenses: 0, currentBalance: 0 })

    await waitFor(() => expect(result.current.balance.currentBalance).toBe(500))
    expect(result.current.balance).toMatchObject({ totalIncome: 2000, totalExpenses: 1500 })
  })
})
