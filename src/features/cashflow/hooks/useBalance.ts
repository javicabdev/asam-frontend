import type { ErrorLike } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import {
  GetCashFlowBalanceDocument,
} from '@/graphql/generated/operations'
import { CashFlowBalance } from '../types'

interface UseBalanceResult {
  balance: CashFlowBalance
  loading: boolean
  error: ErrorLike | undefined
  refetch: () => Promise<unknown>
}

export const useBalance = (): UseBalanceResult => {
  const { data, loading, error, refetch } = useQuery(GetCashFlowBalanceDocument, {
    fetchPolicy: 'cache-and-network',
  })

  return {
    balance: data?.cashFlowBalance || {
      totalIncome: 0,
      totalExpenses: 0,
      currentBalance: 0,
    },
    loading,
    error,
    refetch,
  }
}
