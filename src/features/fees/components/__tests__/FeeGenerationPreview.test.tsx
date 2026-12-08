import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { FeeGenerationPreviewComponent } from '../FeeGenerationPreview'
import type { FeeGenerationPreview } from '../../types'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}))

const basePreview: FeeGenerationPreview = {
  year: 2027,
  baseFeeAmount: 30,
  familyFeeExtra: 20,
  yearStatus: { kind: 'new' },
  previousAmounts: null,
}

const renderPreview = (preview: FeeGenerationPreview) => {
  const onConfirm = vi.fn()
  render(<FeeGenerationPreviewComponent preview={preview} onConfirm={onConfirm} onBack={vi.fn()} />)
  return onConfirm
}

describe('FeeGenerationPreviewComponent', () => {
  it('generates a new year directly', () => {
    const onConfirm = renderPreview(basePreview)

    fireEvent.click(screen.getByRole('button', { name: 'generation.preview.confirmCreate' }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('re-runs an existing year without changes and no acknowledgement', () => {
    renderPreview({ ...basePreview, yearStatus: { kind: 'existing', amountsLocked: false, pendingPayments: 6 } })

    expect(screen.getByText('generation.preview.alreadyExistsWarning')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'generation.preview.confirmUpdate' })).toBeEnabled()
  })

  it('requires acknowledging an amount change before confirming', () => {
    const onConfirm = renderPreview({
      ...basePreview,
      baseFeeAmount: 35,
      yearStatus: { kind: 'existing', amountsLocked: false, pendingPayments: 6 },
      previousAmounts: { baseFeeAmount: 30, familyFeeExtra: 20 },
    })

    const confirm = screen.getByRole('button', { name: 'generation.preview.confirmUpdate' })
    expect(confirm).toBeDisabled()
    expect(screen.getByText('generation.preview.amountsChangeTitle')).toBeInTheDocument()
    expect(screen.getByText('generation.preview.amountsChangeBody')).toBeInTheDocument()
    // Only the amount that changes is listed
    expect(screen.getByText(/generation.preview.baseFeeAmount: /)).toBeInTheDocument()
    expect(screen.queryByText(/generation.preview.familyFeeExtra: /)).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('checkbox', { name: 'generation.preview.amountsChangeConfirm' }))
    fireEvent.click(confirm)

    expect(onConfirm).toHaveBeenCalledTimes(1)
  })
})
