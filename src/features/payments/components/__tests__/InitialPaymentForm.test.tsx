import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InitialPaymentForm } from '../InitialPaymentForm'
import type { MemberPayment } from '../../hooks/useMemberPayments'
import type { InitialPaymentFormData } from '../../types'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'es' } }),
}))

const pendingPayment: MemberPayment = {
  id: '42',
  member: {
    miembro_id: '7',
    numero_socio: 'B00007',
    nombre: 'Awa',
    apellidos: 'Diop',
    tipo_membresia: 'INDIVIDUAL',
  },
  amount: 30,
  payment_date: null,
  status: 'PENDING',
  payment_method: null,
}

const renderForm = (props: { memberRegistrationDate?: string; loading?: boolean; error?: string | null } = {}) => {
  const onSubmit = vi.fn<(data: InitialPaymentFormData) => void>()
  render(
    <InitialPaymentForm
      memberId="7"
      pendingPayment={pendingPayment}
      memberRegistrationDate={props.memberRegistrationDate}
      onSubmit={onSubmit}
      loading={props.loading ?? false}
      error={props.error ?? null}
    />
  )
  return { onSubmit }
}

const submitButton = () => screen.getByRole('button', { name: /initialPaymentForm\.confirm/ })

describe('InitialPaymentForm', () => {
  it('proposes the pending fee amount in cash', async () => {
    const { onSubmit } = renderForm()

    await userEvent.click(submitButton())

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ amount: 30, payment_method: 'CASH', notes: undefined })
  })

  it('sends the amount and notes the administrator typed', async () => {
    const { onSubmit } = renderForm()

    const amount = screen.getByRole('spinbutton', { name: /initialPaymentForm\.amountLabel/ })
    await userEvent.clear(amount)
    await userEvent.type(amount, '25.5')
    await userEvent.type(screen.getByRole('textbox', { name: /initialPaymentForm\.notesLabel/ }), '  half now  ')
    await userEvent.click(submitButton())

    expect(onSubmit.mock.calls[0][0]).toMatchObject({ amount: 25.5, notes: 'half now' })
  })

  it('dates the payment on the registration day when the member joined in the past', async () => {
    const { onSubmit } = renderForm({ memberRegistrationDate: '2024-02-10T09:30:00.000Z' })

    await userEvent.click(submitButton())

    expect(onSubmit.mock.calls[0][0].payment_date).toBe('2024-02-10T09:30:00.000Z')
  })

  it('dates the payment now when there is no earlier registration date', async () => {
    const before = Date.now()
    const { onSubmit } = renderForm()

    await userEvent.click(submitButton())

    const sent = new Date(onSubmit.mock.calls[0][0].payment_date ?? '').getTime()
    expect(sent).toBeGreaterThanOrEqual(before - 1000)
    expect(sent).toBeLessThanOrEqual(Date.now())
  })

  it('shows the error and blocks the button while the payment is being confirmed', () => {
    renderForm({ loading: true, error: 'Could not confirm' })

    expect(screen.getByText('Could not confirm')).toBeInTheDocument()
    expect(submitButton()).toBeDisabled()
  })
})
