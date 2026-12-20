import { useState } from 'react'
import { useErrorMessage } from '@/hooks/useErrorMessage'
import { useConfirmPayment } from './useConfirmPayment'
import type { InitialPaymentFormData } from '../types'
import type { ConfirmPaymentMutation } from '../api/mutations'

type ConfirmedPayment = ConfirmPaymentMutation['confirmPayment']

interface UsePaymentFormOptions {
  memberId: string
  pendingPaymentId: string
  getFamilyId?: () => string | null | undefined
  isFamily: boolean
  onSuccess?: (payment: ConfirmedPayment) => void | Promise<void>
}

export const usePaymentForm = (options: UsePaymentFormOptions) => {
  const { pendingPaymentId, onSuccess } = options
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const { confirmPayment, loading: confirmLoading } = useConfirmPayment()
  const getErrorMessage = useErrorMessage()

  const handleSubmit = async (formData: InitialPaymentFormData) => {
    setError(null)
    setIsLoading(true)

    try {
      console.log('💳 [usePaymentForm] Confirming payment:', {
        pendingPaymentId,
        formData,
      })

      // Confirm payment with all data in a single operation
      // Backend will update: status, payment_method, payment_date, notes, and amount
      // ⭐ Usar la fecha que viene del formulario (puede ser fecha histórica o actual)
      const confirmedPayment = await confirmPayment(
        pendingPaymentId,
        formData.payment_method, // Use payment method from form (CASH, TRANSFER, or CARD)
        formData.payment_date, // Usar fecha del formulario (ya viene como string ISO)
        formData.notes?.trim() || undefined,
        formData.amount // Pass the amount (can be modified from the original)
      )

      if (!confirmedPayment) {
        throw new Error('Error al confirmar el pago')
      }

      console.log(`✅ [usePaymentForm] Payment confirmed successfully with ${formData.payment_method} method`)

      // Success callback
      if (onSuccess) {
        void onSuccess(confirmedPayment)
      }

      return confirmedPayment
    } catch (err) {
      console.error('❌ [usePaymentForm] Error processing payment:', err)
      const errorMessage = getErrorMessage(err)
      setError(errorMessage)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return {
    handleSubmit,
    loading: isLoading || confirmLoading,
    error,
    setError,
  }
}
