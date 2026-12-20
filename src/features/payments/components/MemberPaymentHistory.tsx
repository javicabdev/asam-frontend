import { useErrorMessage } from '@/hooks/useErrorMessage'
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Stack,
  Divider,
} from '@mui/material'
import { useNavigate } from 'react-router'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  Receipt as ReceiptIcon,
  Launch as LaunchIcon,
  CheckCircleOutlined as ConfirmIcon,
  Block as CancelIcon,
} from '@mui/icons-material'
import { useSnackbar } from 'notistack'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useMemberPayments, MemberPayment } from '../hooks/useMemberPayments'
import { PaymentStatusChip } from './PaymentStatusChip'
import { useReceiptGenerator } from '../hooks/useReceiptGenerator'
import { ConfirmPaymentDialog } from './ConfirmPaymentDialog'
import { CancelPaymentDialog } from './CancelPaymentDialog'
import { useAuthStore } from '@/stores/authStore'
import type { PaymentListItem } from '../types'

interface MemberPaymentHistoryProps {
  memberId: string
  membershipType: 'INDIVIDUAL' | 'FAMILY'
  maxRows?: number
}

/**
 * Component to display member's payment history
 * Shows a compact table with recent payments and summary
 */
export function MemberPaymentHistory({ memberId, membershipType, maxRows = 10 }: MemberPaymentHistoryProps) {
  const { t } = useTranslation('payments')
  const getErrorMessage = useErrorMessage()
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const { payments, loading, error, totalPaid } = useMemberPayments(memberId, membershipType)
  const { generateReceipt, isGenerating } = useReceiptGenerator()
  const [confirmDialog, setConfirmDialog] = useState<{ open: boolean; payment: PaymentListItem | null }>({
    open: false,
    payment: null,
  })
  const [paymentToCancel, setPaymentToCancel] = useState<PaymentListItem | null>(null)
  const isAdmin = useAuthStore((state) => state.user?.role === 'admin')

  // Format currency to EUR
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  // Format date to DD/MM/YYYY HH:mm or DD/MM/YYYY
  const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return ''

    try {
      // Use parseISO to correctly parse ISO date strings
      const date = parseISO(dateString)
      // Check if date is valid (not 0001-01-01 or other invalid dates)
      if (date.getFullYear() < 1900 || isNaN(date.getTime())) {
        return ''
      }

      // Check if this looks like a date-only value (stored as UTC midnight)
      // When backend stores a date without time as UTC 00:00:00Z, it becomes 01:00 or 02:00 in local time
      const hours = date.getHours()
      const minutes = date.getMinutes()
      const seconds = date.getSeconds()

      // If it's midnight (00:00:00) or 01:00:00/02:00:00 with no minutes/seconds (UTC conversion artifact)
      const isProbablyDateOnly =
        (hours === 0 && minutes === 0 && seconds === 0) || // Midnight local
        ((hours === 1 || hours === 2) && minutes === 0 && seconds === 0) // UTC midnight -> local conversion

      // If it looks like a date-only, show only date; otherwise show date and time
      return isProbablyDateOnly
        ? format(date, 'dd/MM/yyyy', { locale: es })
        : format(date, 'dd/MM/yyyy HH:mm', { locale: es })
    } catch {
      return ''
    }
  }

  // Translate payment method
  const translateMethod = (method: string | null | undefined): string => {
    if (!method) return ''

    const methodKey = method.toUpperCase()
    if (methodKey === 'CASH') return t('history.methodCash')
    if (methodKey === 'TRANSFER') return t('history.methodTransfer')
    if (methodKey === 'CARD') return t('history.methodCard')
    return method
  }

  // Transform MemberPayment to the PaymentListItem shape the dialogs expect
  const toPaymentListItem = (payment: MemberPayment): PaymentListItem => {
    const isFamilyPayment = payment.member.tipo_membresia === 'FAMILY'
    return {
      id: payment.id,
      memberId: payment.member.miembro_id,
      memberName: `${payment.member.nombre} ${payment.member.apellidos}`,
      memberNumber: payment.member.numero_socio,
      familyName: isFamilyPayment ? `Familia ${payment.member.numero_socio}` : undefined,
      amount: payment.amount,
      paymentDate: payment.payment_date,
      status: payment.status as 'PENDING' | 'PAID' | 'CANCELLED',
      paymentMethod: payment.payment_method,
      notes: payment.notes,
      membershipFeeYear: payment.membership_fee?.year ?? null,
    }
  }

  // Handle download receipt
  const handleDownloadReceipt = async (payment: MemberPayment) => {
    try {
      // Validate that we have member data
      if (!payment.member) {
        enqueueSnackbar(
          t('history.errorNoMemberData'),
          { variant: 'error' }
        )
        return
      }

      await generateReceipt(toPaymentListItem(payment), true)

      enqueueSnackbar(t('history.receiptSuccess'), { variant: 'success' })
    } catch (error) {
      console.error('Error downloading receipt:', error)
      enqueueSnackbar(
        t('history.receiptError'),
        { variant: 'error' }
      )
    }
  }

  // Handle confirm payment - open dialog
  const handleConfirmPayment = (payment: MemberPayment) => {
    setConfirmDialog({ open: true, payment: toPaymentListItem(payment) })
  }

  // Handle dialog success - reload page to show updated data
  const handleDialogSuccess = () => {
    setConfirmDialog({ open: false, payment: null })
    // Reload page to refresh payment data
    window.location.reload()
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ my: 2 }}>
        {t('history.loadError')} {getErrorMessage(error)}
      </Alert>
    )
  }

  const displayPayments = payments.slice(0, maxRows)
  const hasMorePayments = payments.length > maxRows

  return (
    <Box>
      {/* Header with summary */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Box>
          <Typography variant="h6" gutterBottom>
            {t('history.title')}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {payments.length} {payments.length === 1 ? t('history.paymentSingular') : t('history.paymentPlural')}
          </Typography>
        </Box>
        <Stack sx={{ alignItems: "center" }} direction="row" spacing={2}>
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ display: "block" }} variant="caption" color="text.secondary">
              {t('history.totalPaid')}
            </Typography>
            <Typography sx={{ fontWeight: "bold" }} variant="h6" color="success.main">
              {formatCurrency(totalPaid)}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            endIcon={<LaunchIcon />}
            onClick={() => void navigate(`/payments?search=${memberId}`)}
          >
            {t('history.viewAll')}
          </Button>
        </Stack>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {payments.length === 0 ? (
        <Alert severity="info" sx={{ my: 2 }}>
          {t('history.noPayments')}
        </Alert>
      ) : (
        <>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>{t('history.columnAnnualFee')}</TableCell>
                  <TableCell>{t('history.columnDate')}</TableCell>
                  <TableCell>{t('history.columnMethod')}</TableCell>
                  <TableCell align="right">{t('history.columnAmount')}</TableCell>
                  <TableCell align="center">{t('history.columnStatus')}</TableCell>
                  <TableCell align="center">{t('history.columnActions')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayPayments.map((payment) => (
                  <TableRow
                    key={payment.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <TableCell>
                      {payment.membership_fee?.year
                        ? t('history.annualFeeYear', { year: payment.membership_fee.year })
                        : t('history.otherPayment')
                      }
                    </TableCell>
                    <TableCell>{formatDate(payment.payment_date)}</TableCell>
                    <TableCell>{translateMethod(payment.payment_method)}</TableCell>
                    <TableCell align="right">
                      <Typography sx={{ fontWeight: "medium" }}
                        variant="body2"
                        color="success.main"
                      >
                        {formatCurrency(payment.amount)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <PaymentStatusChip status={payment.status} />
                    </TableCell>
                    <TableCell align="center">
                      {payment.status.toUpperCase() === 'PAID' && (
                        <Button
                          size="small"
                          startIcon={<ReceiptIcon />}
                          onClick={() => void handleDownloadReceipt(payment)}
                          disabled={isGenerating}
                        >
                          {t('history.receiptButton')}
                        </Button>
                      )}
                      {payment.status.toUpperCase() === 'PENDING' && (
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          startIcon={<ConfirmIcon />}
                          onClick={() => handleConfirmPayment(payment)}
                        >
                          {t('history.confirmButton')}
                        </Button>
                      )}
                      {isAdmin && payment.status.toUpperCase() === 'PENDING' && (
                        <Button
                          size="small"
                          color="error"
                          startIcon={<CancelIcon />}
                          onClick={() => setPaymentToCancel(toPaymentListItem(payment))}
                          sx={{ ml: 1 }}
                        >
                          {t('history.cancelButton')}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {hasMorePayments && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <Button
                variant="text"
                size="small"
                onClick={() => void navigate(`/payments?search=${memberId}`)}
              >
                {t('history.viewRemaining', { count: payments.length - maxRows })}
              </Button>
            </Box>
          )}
        </>
      )}

      {/* Confirm Payment Dialog */}
      <ConfirmPaymentDialog
        open={confirmDialog.open}
        payment={confirmDialog.payment}
        onClose={() => setConfirmDialog({ open: false, payment: null })}
        onSuccess={handleDialogSuccess}
      />

      <CancelPaymentDialog
        open={paymentToCancel !== null}
        payment={paymentToCancel}
        onClose={() => setPaymentToCancel(null)}
        onSuccess={() => window.location.reload()}
      />
    </Box>
  )
}
