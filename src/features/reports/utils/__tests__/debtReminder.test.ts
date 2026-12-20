import { describe, expect, it } from 'vitest'
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getDebtorContactMember,
  toWhatsAppNumber,
} from '../debtReminder'
import type { Debtor, DebtorMemberInfo } from '../../types'

const member: DebtorMemberInfo = { id: '7', memberNumber: 'B00007', firstName: 'Awa', lastName: 'Diop' }

const debtor = (overrides: Partial<Debtor>): Debtor => ({
  type: 'INDIVIDUAL',
  pendingPayments: [],
  totalDebt: 30,
  oldestDebtDays: 10,
  oldestDebtDate: '2026-01-01T00:00:00Z',
  ...overrides,
})

describe('toWhatsAppNumber', () => {
  it('adds the Spanish prefix to a 9-digit number', () => {
    expect(toWhatsAppNumber('600 111 222')).toBe('34600111222')
  })

  it('keeps a number that already has a country prefix', () => {
    expect(toWhatsAppNumber('+34 600-111-222')).toBe('34600111222')
    expect(toWhatsAppNumber('0034600111222')).toBe('34600111222')
    expect(toWhatsAppNumber('+221 77 123 45 67')).toBe('221771234567')
  })

  it('rejects numbers that are missing, too short or too long', () => {
    expect(toWhatsAppNumber(null)).toBeNull()
    expect(toWhatsAppNumber('')).toBeNull()
    expect(toWhatsAppNumber('12345')).toBeNull()
    expect(toWhatsAppNumber('1234567890123456')).toBeNull()
    expect(toWhatsAppNumber('no phone')).toBeNull()
  })
})

describe('buildWhatsAppUrl', () => {
  it('opens a chat with the number and the encoded message', () => {
    expect(buildWhatsAppUrl('600 111 222', 'Hola Awa, debes 30,00 €')).toBe(
      'https://wa.me/34600111222?text=Hola%20Awa%2C%20debes%2030%2C00%20%E2%82%AC'
    )
  })

  it('gives no link without a usable phone', () => {
    expect(buildWhatsAppUrl(null, 'Hola')).toBeNull()
  })
})

describe('buildMailtoUrl', () => {
  it('opens a new message with the address, subject and body encoded', () => {
    expect(buildMailtoUrl(' awa@example.org ', 'Cuotas pendientes', 'Hola Awa, debes 30,00 €')).toBe(
      'mailto:awa@example.org?subject=Cuotas%20pendientes&body=Hola%20Awa%2C%20debes%2030%2C00%20%E2%82%AC'
    )
  })

  it('gives no link without a usable address', () => {
    expect(buildMailtoUrl(null, 'Subject', 'Body')).toBeNull()
    expect(buildMailtoUrl('', 'Subject', 'Body')).toBeNull()
    expect(buildMailtoUrl('not an email', 'Subject', 'Body')).toBeNull()
    expect(buildMailtoUrl('awa@example.org?bcc=x@example.org', 'Subject', 'Body')).toBeNull()
  })
})

describe('getDebtorContactMember', () => {
  it('is the member for an individual and the main member for a family', () => {
    expect(getDebtorContactMember(debtor({ member }))).toBe(member)
    expect(
      getDebtorContactMember(
        debtor({
          type: 'FAMILY',
          family: { id: '3', familyName: 'Familia Diop', primaryMember: member, totalMembers: 4 },
        })
      )
    ).toBe(member)
    expect(getDebtorContactMember(debtor({}))).toBeNull()
  })
})
