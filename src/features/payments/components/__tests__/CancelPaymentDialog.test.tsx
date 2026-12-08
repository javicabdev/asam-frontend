import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { CancelPaymentDialog } from '../CancelPaymentDialog'
import type { PaymentListItem } from '../../types'

const cancelPayment = vi.fn()
const enqueueSnackbar = vi.fn()

vi.mock('../../hooks/useCancelPayment', () => ({
  useCancelPayment: () => ({ cancelPayment, loading: false }),
}))

vi.mock('notistack', () => ({
  useSnackbar: () => ({ enqueueSnackbar }),
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'es' },
  }),
}))

const payment: PaymentListItem = {
  id: '42',
  memberId: '7',
  memberName: 'Awa Diop',
  memberNumber: 'B00007',
  amount: 30,
  paymentDate: null,
  status: 'PENDING',
  paymentMethod: null,
  membershipFeeYear: 2026,
}

const renderDialog = () => {
  const onClose = vi.fn()
  const onSuccess = vi.fn()
  render(<CancelPaymentDialog open payment={payment} onClose={onClose} onSuccess={onSuccess} />)
  return { onClose, onSuccess }
}

describe('CancelPaymentDialog', () => {
  beforeEach(() => {
    cancelPayment.mockReset()
    enqueueSnackbar.mockReset()
  })

  it('requires a reason before cancelling', async () => {
    renderDialog()

    await userEvent.click(screen.getByRole('button', { name: 'cancelDialog.confirmButton' }))

    expect(await screen.findByText('cancelDialog.reasonRequired')).toBeInTheDocument()
    expect(cancelPayment).not.toHaveBeenCalled()
  })

  it('cancels the payment with the trimmed reason and notifies success', async () => {
    cancelPayment.mockResolvedValue({ ok: true })
    const { onClose, onSuccess } = renderDialog()

    await userEvent.type(screen.getByLabelText(/cancelDialog.reasonLabel/), '  Cuota duplicada  ')
    await userEvent.click(screen.getByRole('button', { name: 'cancelDialog.confirmButton' }))

    await waitFor(() => expect(cancelPayment).toHaveBeenCalledWith('42', 'Cuota duplicada'))
    expect(onSuccess).toHaveBeenCalled()
    expect(onClose).toHaveBeenCalled()
    expect(enqueueSnackbar).toHaveBeenCalledWith('cancelDialog.successMessage', { variant: 'success' })
  })

  it('keeps the dialog open and shows the backend error on failure', async () => {
    cancelPayment.mockResolvedValue({ ok: false, message: 'Payment is already cancelled' })
    const { onClose, onSuccess } = renderDialog()

    await userEvent.type(screen.getByLabelText(/cancelDialog.reasonLabel/), 'Error')
    await userEvent.click(screen.getByRole('button', { name: 'cancelDialog.confirmButton' }))

    await waitFor(() =>
      expect(enqueueSnackbar).toHaveBeenCalledWith('Payment is already cancelled', { variant: 'error' })
    )
    expect(onSuccess).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
  })
})
