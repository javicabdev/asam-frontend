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

  const [mutate, { loading, error }] = useMutation(DeleteCashFlowDocument, {
    refetchQueries: ['GetCashFlows', 'GetCashFlowBalance'],
    awaitRefetchQueries: true,
    onCompleted: () => {
      enqueueSnackbar('Transacción eliminada correctamente', {
        variant: 'success',
      })
    },
    onError: (err) => {
      enqueueSnackbar(`Error al eliminar transacción: ${err.message}`, {
        variant: 'error',
      })
    },
  })

  const deleteCashFlow = async (id: string) => {
    return mutate({ variables: { id } })
  }

  return { deleteCashFlow, loading, error }
}
