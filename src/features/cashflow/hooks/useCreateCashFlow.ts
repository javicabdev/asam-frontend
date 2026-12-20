import { useTranslation } from 'react-i18next'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import type { ApolloClient, ErrorLike } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import {
  CreateCashFlowDocument,
  type CreateCashFlowMutation,
} from '@/graphql/generated/operations'
import { useSnackbar } from 'notistack'
import { CreateCashFlowInput } from '../types'

interface UseCreateCashFlowResult {
  createCashFlow: (input: CreateCashFlowInput) => Promise<ApolloClient.MutateResult<CreateCashFlowMutation>>
  loading: boolean
  error: ErrorLike | undefined
}

export const useCreateCashFlow = (): UseCreateCashFlowResult => {
  const { enqueueSnackbar } = useSnackbar()
  const { t } = useTranslation('cashflow')
  const getErrorMessage = useErrorMessage()

  const [mutate, { loading, error }] = useMutation(CreateCashFlowDocument, {
    refetchQueries: ['GetCashFlows', 'GetCashFlowBalance'],
    awaitRefetchQueries: true,
    onCompleted: () => {
      enqueueSnackbar(t('success.created'), {
        variant: 'success',
      })
    },
    onError: (err) => {
      enqueueSnackbar(getErrorMessage(err, t('error.create')), {
        variant: 'error',
      })
    },
  })

  const createCashFlow = async (input: CreateCashFlowInput) => {
    return mutate({
      variables: {
        input: {
          date: input.date,
          operation_type: input.operationType,
          amount: input.amount,
          detail: input.detail,
          member_id: input.memberId || undefined,
        },
      },
    })
  }

  return { createCashFlow, loading, error }
}
