import { describe, expect, it } from 'vitest'
import { amountsChanged, toGenerationOptions } from '../generationOptions'

const raw = {
  year: 2027,
  fee_exists: false,
  amounts_locked: false,
  pending_payments: 0,
  base_fee_amount: 30,
  family_fee_extra: 20,
}

describe('toGenerationOptions', () => {
  it('maps a new year', () => {
    expect(toGenerationOptions(raw)).toEqual({
      year: 2027,
      amounts: { baseFeeAmount: 30, familyFeeExtra: 20 },
      yearStatus: { kind: 'new' },
    })
  })

  it('maps an existing year with its lock', () => {
    expect(
      toGenerationOptions({ ...raw, fee_exists: true, amounts_locked: true, pending_payments: 6 }).yearStatus
    ).toEqual({
      kind: 'existing',
      amountsLocked: true,
      pendingPayments: 6,
    })
  })

  it('ignores the lock flag for a new year', () => {
    expect(toGenerationOptions({ ...raw, amounts_locked: true }).yearStatus).toEqual({ kind: 'new' })
  })
})

describe('amountsChanged', () => {
  const stored = { baseFeeAmount: 30, familyFeeExtra: 20 }

  it('is false for the same amounts', () => {
    expect(amountsChanged(stored, { ...stored })).toBe(false)
  })

  it.each([
    [{ baseFeeAmount: 35, familyFeeExtra: 20 }],
    [{ baseFeeAmount: 30, familyFeeExtra: 50 }],
  ])('is true when an amount differs (%o)', (next) => {
    expect(amountsChanged(stored, next)).toBe(true)
  })
})
