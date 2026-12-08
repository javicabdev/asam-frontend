import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FeeGenerationForm } from '../FeeGenerationForm'
import type { FeeGenerationOptions } from '../../types'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}))

const options = (yearStatus: FeeGenerationOptions['yearStatus']): FeeGenerationOptions => ({
  year: 2027,
  amounts: { baseFeeAmount: 30, familyFeeExtra: 20 },
  yearStatus,
})

const renderForm = (opts: FeeGenerationOptions) =>
  render(
    <FeeGenerationForm
      options={opts}
      initialValues={{ year: opts.year, ...opts.amounts }}
      onSubmit={vi.fn()}
    />
  )

describe('FeeGenerationForm', () => {
  it('shows the year read-only', () => {
    renderForm(options({ kind: 'new' }))

    const year = screen.getByLabelText('generation.form.year')
    expect(year).toHaveValue('2027')
    expect(year).toHaveAttribute('readonly')
  })

  it('lets an existing, unpaid year be corrected', () => {
    renderForm(options({ kind: 'existing', amountsLocked: false, pendingPayments: 6 }))

    expect(screen.getByText('generation.form.existingInfo')).toBeInTheDocument()
    expect(screen.getByLabelText(/generation.form.baseFeeAmount/)).toBeEnabled()
  })

  it('locks the amounts of a year with collected payments', () => {
    renderForm(options({ kind: 'existing', amountsLocked: true, pendingPayments: 5 }))

    expect(screen.getByText('generation.form.lockedWarning')).toBeInTheDocument()
    expect(screen.getByLabelText(/generation.form.baseFeeAmount/)).toBeDisabled()
    expect(screen.getByLabelText(/generation.form.familyFeeExtra/)).toBeDisabled()
    expect(screen.getByRole('button', { name: 'generation.form.continue' })).toBeEnabled()
  })
})
