import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from '@mui/material'
import { Block as CancelIcon } from '@mui/icons-material'
import { yupResolver } from '@hookform/resolvers/yup'
import { useSnackbar } from 'notistack'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import * as yup from 'yup'

import { useCancelPayment } from '../hooks/useCancelPayment'
import type { PaymentListItem } from '../types'

const REASON_MIN_LENGTH = 3
const REASON_MAX_LENGTH = 500

const cancelPaymentSchema = yup.object({
  reason: yup
    .string()
    .trim()
    .required('cancelDialog.reasonRequired')
    .min(REASON_MIN_LENGTH, 'cancelDialog.reasonMin')
    .max(REASON_MAX_LENGTH, 'cancelDialog.reasonMax'),
})

type CancelPaymentFormValues = yup.InferType<typeof cancelPaymentSchema>

interface CancelPaymentDialogProps {
  open: boolean
  payment: PaymentListItem | null
  onClose: () => void
  onSuccess?: () => void
}

/**
 * Dialog to cancel a pending payment (PENDING → CANCELLED), asking for a reason.
 */
export function CancelPaymentDialog({ open, payment, onClose, onSuccess }: CancelPaymentDialogProps) {
  const { t, i18n } = useTranslation('payments')
  const { enqueueSnackbar } = useSnackbar()
  const { cancelPayment, loading } = useCancelPayment()

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CancelPaymentFormValues>({
    resolver: yupResolver(cancelPaymentSchema),
    defaultValues: { reason: '' },
  })

  const handleClose = () => {
    if (loading) return
    reset()
    onClose()
  }

  const onSubmit = async ({ reason }: CancelPaymentFormValues) => {
    if (!payment) return

    const result = await cancelPayment(payment.id, reason)
    if (result.ok) {
      enqueueSnackbar(t('cancelDialog.successMessage'), { variant: 'success' })
      reset()
      onSuccess?.()
      onClose()
      return
    }
    enqueueSnackbar(result.message ?? t('cancelDialog.errorMessage'), { variant: 'error' })
  }

  if (!payment) return null

  const locale = i18n.language === 'wo' ? 'fr-SN' : i18n.language === 'fr' ? 'fr-FR' : 'es-ES'
  const formattedAmount = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(
    payment.amount
  )

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CancelIcon color="error" />
            <Typography variant="h6" component="span">
              {t('cancelDialog.title')}
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Box sx={{ mb: 3, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {t('cancelDialog.member')}
            </Typography>
            <Typography variant="h6" gutterBottom>
              {payment.memberName} ({payment.memberNumber})
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {t('cancelDialog.concept')}
            </Typography>
            <Typography variant="body1" gutterBottom>
              {payment.membershipFeeYear
                ? t('cancelDialog.conceptAnnualFee', { year: payment.membershipFeeYear })
                : t('cancelDialog.conceptOther')}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {t('cancelDialog.amount')}
            </Typography>
            <Typography variant="body1">{formattedAmount}</Typography>
          </Box>

          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t('cancelDialog.reasonLabel')}
                placeholder={t('cancelDialog.reasonPlaceholder')}
                multiline
                rows={3}
                fullWidth
                required
                autoFocus
                error={!!errors.reason}
                helperText={
                  errors.reason?.message
                    ? t(errors.reason.message, { min: REASON_MIN_LENGTH, max: REASON_MAX_LENGTH })
                    : t('cancelDialog.reasonHelper')
                }
              />
            )}
          />

          <Alert severity="warning" sx={{ mt: 2 }}>
            {t('cancelDialog.warning')}
          </Alert>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} disabled={loading}>
            {t('cancelDialog.back')}
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="error"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <CancelIcon />}
          >
            {loading ? t('cancelDialog.cancelling') : t('cancelDialog.confirmButton')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
