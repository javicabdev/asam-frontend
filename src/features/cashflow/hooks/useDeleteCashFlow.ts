import { useTranslation } from 'react-i18next'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import type { ApolloClient, ErrorLike } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import {
  DeleteCashFlowDocument,
  type DeleteCashFlowMutation,
} from '@/graphql/generated/operations'
import { useSnackbar } from 'notistack'

interface UseDeleteCashFlowResult {
  deleteCashFlow: (id: string) => Promise<ApolloClient.MutateResult<DeleteCashFlowMutation>>
  loading: boolean
  error: ErrorLike | undefined
}

export const useDeleteCashFlow = (): UseDeleteCashFlowResult => {
  const { enqueueSnackbar } = useSnackbar()
  const { t } = useTranslation('cashflow')
  const getErrorMessage = useErrorMessage()

  const [mutate, { loading, error }] = useMutation(DeleteCashFlowDocument, {
    refetchQueries: ['GetCashFlows', 'GetCashFlowBalance'],
    awaitRefetchQueries: true,
    onCompleted: () => {
      enqueueSnackbar(t('success.deleted'), {
        variant: 'success',
      })
    },
    onError: (err) => {
      enqueueSnackbar(getErrorMessage(err, t('error.delete')), {
        variant: 'error',
      })
    },
  })

  const deleteCashFlow = async (id: string) => {
    return mutate({ variables: { id } })
  }

  return { deleteCashFlow, loading, error }
}
