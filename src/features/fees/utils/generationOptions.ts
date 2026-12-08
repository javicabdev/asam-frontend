import type { AnnualFeeGenerationOptionsQuery } from '@/graphql/generated/operations'
import type { FeeAmounts, FeeGenerationOptions } from '../types'

type RawGenerationOptions = AnnualFeeGenerationOptionsQuery['annualFeeGenerationOptions']

/**
 * Map the backend generation options to the feature model.
 *
 * The backend decides the only year that can be generated. A year that
 * already exists can be re-run to correct amounts (unless it has collected
 * payments) or to complete missing members.
 */
export const toGenerationOptions = (raw: RawGenerationOptions): FeeGenerationOptions => ({
  year: raw.year,
  amounts: {
    baseFeeAmount: raw.base_fee_amount,
    familyFeeExtra: raw.family_fee_extra,
  },
  yearStatus: raw.fee_exists
    ? { kind: 'existing', amountsLocked: raw.amounts_locked, pendingPayments: raw.pending_payments }
    : { kind: 'new' },
})

export const amountsChanged = (before: FeeAmounts, after: FeeAmounts): boolean =>
  before.baseFeeAmount !== after.baseFeeAmount || before.familyFeeExtra !== after.familyFeeExtra
