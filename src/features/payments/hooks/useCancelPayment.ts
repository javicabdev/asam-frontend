import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useCallback } from 'react'
import { useMutation } from '@apollo/client/react'
import { CancelPaymentDocument } from '../api/mutations'

export type CancelPaymentResult = { ok: true } | { ok: false; message: string | null }

interface UseCancelPaymentResult {
  cancelPayment: (paymentId: string, reason: string) => Promise<CancelPaymentResult>
  loading: boolean
}

/**
 * Cancels a payment (status → CANCELLED). Admin only on the backend.
 * The backend may answer `success: false` without throwing, so both paths
 * are folded into a single discriminated result.
 */
export function useCancelPayment(): UseCancelPaymentResult {
  const [cancelPaymentMutation, { loading }] = useMutation(CancelPaymentDocument)
  const getErrorMessage = useErrorMessage()

  const cancelPayment = useCallback(
    async (paymentId: string, reason: string): Promise<CancelPaymentResult> => {
      try {
        const result = await cancelPaymentMutation({
          variables: { id: paymentId, reason },
        })
        const response = result.data?.cancelPayment
        if (response?.success) {
          return { ok: true }
        }
        return { ok: false, message: response?.error ?? null }
      } catch (err) {
        return { ok: false, message: getErrorMessage(err) }
      }
    },
    [cancelPaymentMutation, getErrorMessage]
  )

  return { cancelPayment, loading }
}
