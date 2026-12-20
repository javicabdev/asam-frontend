import { describe, expect, it } from 'vitest'
import {
  formatCurrency,
  formatReceiptDate,
  generateReceiptNumber,
  paymentToReceiptData,
  translatePaymentMethod,
} from '../receiptUtils'
import type { PaymentListItem } from '../../types'

// Intl uses non-breaking spaces before the currency symbol
const plainSpaces = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ')

describe('receiptUtils', () => {
  it('builds the receipt number from the payment id', () => {
    expect(generateReceiptNumber('42')).toBe('ASAM-42')
  })

  it('formats amounts in euros with two decimals', () => {
    expect(plainSpaces(formatCurrency(30))).toBe('30,00 €')
    expect(plainSpaces(formatCurrency(12345.5))).toBe('12.345,50 €')
  })

  it('formats a date without time as a plain date', () => {
    expect(formatReceiptDate('2025-01-15T00:00:00')).toBe('15 de enero de 2025')
    expect(formatReceiptDate('2025-01-15T00:00:00', 'fr-FR')).toBe('15 janvier 2025')
  })

  it('keeps the time when the payment has one', () => {
    expect(formatReceiptDate('2025-01-15T14:30:00')).toBe('15 de enero de 2025 a las 14:30')
    expect(formatReceiptDate('2025-01-15T14:30:00', 'fr-SN')).toBe('15 janvier 2025 à 14h30')
  })

  it('returns an empty date for a payment that has none', () => {
    expect(formatReceiptDate(null)).toBe('')
  })

  it('translates the payment method and keeps unknown ones', () => {
    expect(translatePaymentMethod('CASH')).toBe('Efectivo')
    expect(translatePaymentMethod('TRANSFER')).toBe('Transferencia Bancaria')
    expect(translatePaymentMethod('BIZUM')).toBe('BIZUM')
    expect(translatePaymentMethod(null)).toBe('')
  })

  it('copies the payment data into the receipt', () => {
    const payment: PaymentListItem = {
      id: '42',
      memberId: '7',
      memberName: 'Awa Diop',
      memberNumber: 'B00007',
      familyName: 'Familia Diop',
      amount: 50,
      paymentDate: '2026-03-01T10:00:00Z',
      status: 'PAID',
      paymentMethod: 'CASH',
      notes: 'Paid at the office',
      membershipFeeYear: 2026,
    }

    expect(paymentToReceiptData(payment)).toMatchObject({
      receiptNumber: 'ASAM-42',
      paymentId: '42',
      memberName: 'Awa Diop',
      memberNumber: 'B00007',
      familyName: 'Familia Diop',
      amount: 50,
      paymentDate: '2026-03-01T10:00:00Z',
      paymentMethod: 'CASH',
      notes: 'Paid at the office',
      membershipFeeYear: 2026,
    })
  })
})
