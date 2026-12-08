import { useQuery } from '@apollo/client/react'
import React from 'react'
import { Alert, Box, CircularProgress } from '@mui/material'
import { useTranslation } from 'react-i18next'
import {
  AnnualFeeGenerationOptionsDocument,
} from '@/graphql/generated/operations'
import { toGenerationOptions } from '../utils/generationOptions'
import { FeeGenerationForm } from './FeeGenerationForm'
import type { FeeGenerationFormData, FeeGenerationOptions } from '../types'

interface FeeGenerationFormStepProps {
  savedFormData: FeeGenerationFormData | null
  onSubmit: (data: FeeGenerationFormData, options: FeeGenerationOptions) => void
  disabled?: boolean
}

/**
 * Form step of the fee generation flow.
 *
 * Loads from the backend the only year that can be generated now, its proposed
 * amounts and whether they can still change.
 * Financial data: always fetched from the network, never from the cache.
 */
export const FeeGenerationFormStep: React.FC<FeeGenerationFormStepProps> = ({
  savedFormData,
  onSubmit,
  disabled = false,
}) => {
  const { t } = useTranslation('fees')
  const { data, error } = useQuery(AnnualFeeGenerationOptionsDocument, { fetchPolicy: 'network-only' })

  if (error) {
    return <Alert severity="error">{t('generation.form.optionsError')}</Alert>
  }

  if (!data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  const options = toGenerationOptions(data.annualFeeGenerationOptions)
  // Saved data from a previous "Back" only applies to the same year
  const initialValues =
    savedFormData?.year === options.year ? savedFormData : { year: options.year, ...options.amounts }

  return (
    <FeeGenerationForm
      options={options}
      initialValues={initialValues}
      onSubmit={(d) => onSubmit(d, options)}
      disabled={disabled}
    />
  )
}
