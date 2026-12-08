import React, { useState } from 'react'
import {
  Box,
  TextField,
  Button,
  Alert,
  InputAdornment,
  Stack,
  Typography,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useFeeValidation, type ValidationErrors } from '../hooks/useFeeValidation'
import type { FeeAmounts, FeeGenerationFormData, FeeGenerationOptions } from '../types'

interface FeeGenerationFormProps {
  options: FeeGenerationOptions
  initialValues: FeeGenerationFormData
  onSubmit: (data: FeeGenerationFormData) => void
  disabled?: boolean
}

type AmountField = keyof FeeAmounts

export const FeeGenerationForm: React.FC<FeeGenerationFormProps> = ({
  options,
  initialValues,
  onSubmit,
  disabled = false,
}) => {
  const { t } = useTranslation('fees')
  const { validateForm, isValid } = useFeeValidation()

  const { yearStatus } = options
  const amountsLocked = yearStatus.kind === 'existing' && yearStatus.amountsLocked
  // Locked amounts are always the stored ones, whatever was typed before
  const [formData, setFormData] = useState<FeeGenerationFormData>(
    amountsLocked ? { year: options.year, ...options.amounts } : initialValues
  )

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleChange = (field: AmountField) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const numValue = parseFloat(event.target.value)

    setFormData((prev) => ({
      ...prev,
      [field]: isNaN(numValue) ? 0 : numValue,
    }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleBlur = (field: AmountField) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))

    // Validate on blur
    const validationErrors = validateForm(formData)
    if (validationErrors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validationErrors[field]! }))
    }
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    // Mark all fields as touched
    setTouched({
      baseFeeAmount: true,
      familyFeeExtra: true,
    })

    // Validate all fields
    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    // Submit if valid
    if (isValid(formData)) {
      onSubmit(formData)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={3}>
        <Typography variant="body2" color="text.secondary">
          {t('generation.form.description')}
        </Typography>

        <TextField
          fullWidth
          label={t('generation.form.year')}
          value={options.year}
          helperText={t('generation.form.yearHelp')}
          disabled={disabled}
          slotProps={{ htmlInput: { readOnly: true } }}
        />

        {yearStatus.kind === 'existing' && !yearStatus.amountsLocked && (
          <Alert severity="info">
            {t('generation.form.existingInfo', { year: options.year })}
          </Alert>
        )}

        {amountsLocked && (
          <Alert severity="warning">
            {t('generation.form.lockedWarning', { year: options.year })}
          </Alert>
        )}

        <TextField
          fullWidth
          required
          type="number"
          label={t('generation.form.baseFeeAmount')}
          value={formData.baseFeeAmount}
          onChange={handleChange('baseFeeAmount')}
          onBlur={handleBlur('baseFeeAmount')}
          error={touched.baseFeeAmount && !!errors.baseFeeAmount}
          helperText={
            touched.baseFeeAmount && errors.baseFeeAmount
              ? errors.baseFeeAmount
              : t('generation.form.baseFeeAmountHelp')
          }
          disabled={disabled || amountsLocked}
          slotProps={{ input: {
            startAdornment: <InputAdornment position="start">€</InputAdornment>,
            inputProps: { min: 0, step: 0.01 },
          } }}
        />

        <TextField
          fullWidth
          type="number"
          label={t('generation.form.familyFeeExtra')}
          value={formData.familyFeeExtra}
          onChange={handleChange('familyFeeExtra')}
          onBlur={handleBlur('familyFeeExtra')}
          error={touched.familyFeeExtra && !!errors.familyFeeExtra}
          helperText={
            touched.familyFeeExtra && errors.familyFeeExtra
              ? errors.familyFeeExtra
              : t('generation.form.familyFeeExtraHelp')
          }
          disabled={disabled || amountsLocked}
          slotProps={{ input: {
            startAdornment: <InputAdornment position="start">€</InputAdornment>,
            inputProps: { min: 0, step: 0.01 },
          } }}
        />

        {Object.keys(errors).length > 0 && (
          <Alert severity="error">
            {t('generation.form.validationError')}
          </Alert>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={disabled}
          >
            {t('generation.form.continue')}
          </Button>
        </Box>
      </Stack>
    </Box>
  )
}
