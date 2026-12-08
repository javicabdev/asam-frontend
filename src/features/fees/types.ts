import type {
  GenerateAnnualFeesInput,
  GenerateAnnualFeesResponse,
  PaymentGenerationDetail,
} from '@/graphql/generated/schema'

// Re-export types from generated schema
export type { GenerateAnnualFeesInput, GenerateAnnualFeesResponse, PaymentGenerationDetail }

/**
 * Amounts of an annual fee. The family fee is base + extra.
 */
export interface FeeAmounts {
  baseFeeAmount: number
  familyFeeExtra: number
}

/**
 * Whether the allowed year already has a fee. A locked year has collected
 * payments, so its amounts can't change (only missing members are added).
 */
export type FeeYearStatus =
  | { kind: 'new' }
  | { kind: 'existing'; amountsLocked: boolean }

/**
 * What the generation dialog may do right now, as decided by the backend
 */
export interface FeeGenerationOptions {
  year: number
  amounts: FeeAmounts
  yearStatus: FeeYearStatus
}

/**
 * Form data for generating annual fees. The year is not editable:
 * it always comes from FeeGenerationOptions.
 */
export interface FeeGenerationFormData extends FeeAmounts {
  year: number
}

/**
 * State machine for fee generation flow
 */
export type FeeGenerationStep = 'form' | 'preview' | 'generating' | 'result' | 'error'

export interface FeeGenerationState {
  step: FeeGenerationStep
  formData: FeeGenerationFormData | null
  preview: FeeGenerationPreview | null
  result: GenerateAnnualFeesResponse | null
  error: string | null
}

/**
 * Preview data before confirming generation
 */
export interface FeeGenerationPreview {
  year: number
  baseFeeAmount: number
  familyFeeExtra: number
  // Note: estimations are calculated client-side or could come from a preview query
  estimatedTotalMembers: number
  estimatedIndividualMembers: number
  estimatedFamilyMembers: number
  estimatedTotalAmount: number
  yearStatus: FeeYearStatus
  // Stored amounts that this run will overwrite; null when nothing changes
  previousAmounts: FeeAmounts | null
}

/**
 * Summary of generation result for UI display
 */
export interface FeeGenerationSummary {
  year: number
  membershipFeeId: string
  paymentsGenerated: number
  paymentsExisting: number
  totalMembers: number
  totalExpectedAmount: number
  successCount: number
  errorCount: number
  details: PaymentGenerationDetail[]
}
