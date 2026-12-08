import type { ErrorLike } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import {
  GetCashFlowDocument,
} from '@/graphql/generated/operations'
import { CashFlowTransaction, OperationType } from '../types'

interface UseCashFlowResult {
  cashFlow: CashFlowTransaction | null
  loading: boolean
  error: ErrorLike | undefined
  refetch: () => Promise<unknown>
}

export const useCashFlow = (id: string): UseCashFlowResult => {
  const { data, loading, error, refetch } = useQuery(GetCashFlowDocument, {
    variables: { id },
    skip: !id,
    fetchPolicy: 'cache-and-network',
  })

  const cashFlow: CashFlowTransaction | null = data?.getCashFlow
    ? {
        id: data.getCashFlow.id,
        date: data.getCashFlow.date,
        operationType: data.getCashFlow.operation_type as OperationType,
        amount: data.getCashFlow.amount,
        detail: data.getCashFlow.detail,
        runningBalance: 0, // TODO: Obtener del backend cuando exponga el campo
        member: data.getCashFlow.member
          ? ({
              id: data.getCashFlow.member.miembro_id,
              firstName: data.getCashFlow.member.nombre,
              lastName: data.getCashFlow.member.apellidos,
              memberNumber: data.getCashFlow.member.numero_socio,
            })
          : null,
        payment: data.getCashFlow.payment
          ? {
              id: data.getCashFlow.payment.id,
              receiptNumber: data.getCashFlow.payment.id,
            }
          : null,
        createdAt: data.getCashFlow.created_at,
      }
    : null

  return {
    cashFlow,
    loading,
    error,
    refetch,
  }
}
