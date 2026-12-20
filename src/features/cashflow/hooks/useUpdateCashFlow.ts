import { useTranslation } from 'react-i18next'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import type { ApolloClient, ErrorLike } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import {
  UpdateCashFlowDocument,
  type UpdateCashFlowMutation,
} from '@/graphql/generated/operations'
import { useSnackbar } from 'notistack'
import { UpdateCashFlowInput } from '../types'

interface UseUpdateCashFlowResult {
  updateCashFlow: (input: UpdateCashFlowInput) => Promise<ApolloClient.MutateResult<UpdateCashFlowMutation>>
  loading: boolean
  error: ErrorLike | undefined
}

export const useUpdateCashFlow = (): UseUpdateCashFlowResult => {
  const { enqueueSnackbar } = useSnackbar()
  const { t } = useTranslation('cashflow')
  const getErrorMessage = useErrorMessage()

  const [mutate, { loading, error }] = useMutation(UpdateCashFlowDocument, {
    refetchQueries: ['GetCashFlows', 'GetCashFlowBalance'],
    awaitRefetchQueries: true,
    onCompleted: () => {
      enqueueSnackbar(t('success.updated'), {
        variant: 'success',
      })
    },
    onError: (err) => {
      enqueueSnackbar(getErrorMessage(err, t('error.update')), {
        variant: 'error',
      })
    },
  })

  const updateCashFlow = async (input: UpdateCashFlowInput) => {
    const { id, ...updateData } = input
    return mutate({
      variables: {
        id,
        input: {
          date: updateData.date,
          operation_type: updateData.operationType,
          amount: updateData.amount,
          detail: updateData.detail,
          member_id: updateData.memberId || undefined,
        },
      },
    })
  }

  return { updateCashFlow, loading, error }
}
