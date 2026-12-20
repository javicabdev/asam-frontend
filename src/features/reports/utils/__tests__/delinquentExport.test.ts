import { describe, expect, it } from 'vitest'
import type { TFunction } from 'i18next'
import { buildDelinquentExcelCsv, buildDelinquentPdfTable } from '../delinquentExport'
import type { DelinquentReportResponse } from '../../types'

const t = ((key: string, options?: { count?: number }) =>
  options?.count === undefined ? key : `${options.count} days`) as unknown as TFunction<'reports'>

const report: DelinquentReportResponse = {
  generatedAt: '2026-12-20T10:00:00Z',
  summary: {
    totalDebtors: 2,
    individualDebtors: 1,
    familyDebtors: 1,
    totalDebtAmount: 130,
    averageDaysOverdue: 40,
    averageDebtPerDebtor: 65,
  },
  debtors: [
    {
      memberId: '1',
      type: 'INDIVIDUAL',
      member: { id: '1', memberNumber: 'B00012', firstName: 'Awa', lastName: 'Diop', phone: '+34 600 111 222' },
      pendingPayments: [],
      totalDebt: 30,
      oldestDebtDays: 40,
      oldestDebtDate: '2026-11-10T00:00:00Z',
      lastPaymentDate: null,
    },
    {
      familyId: '2',
      type: 'FAMILY',
      family: {
        id: '2',
        familyName: 'Familia Ndiaye',
        totalMembers: 4,
        primaryMember: {
          id: '3',
          memberNumber: 'A00005',
          firstName: 'Moussa',
          lastName: 'Ndiaye',
          email: 'moussa@example.org',
        },
      },
      pendingPayments: [],
      totalDebt: 1100.5,
      oldestDebtDays: 400,
      oldestDebtDate: '2025-11-15T00:00:00Z',
    },
  ],
}

// Intl uses non-breaking spaces before the currency symbol
const plainSpaces = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ')

describe('buildDelinquentPdfTable', () => {
  it('starts with the member number and ends with a blank column to mark payments on paper', () => {
    const { head, body } = buildDelinquentPdfTable(report, t)

    expect(head).toEqual([
      'delinquent.table.memberNumber',
      'delinquent.table.debtor',
      'delinquent.table.type',
      'delinquent.table.totalDebt',
      'delinquent.table.oldestDebt',
      'delinquent.table.contact',
      'delinquent.table.paid',
    ])
    expect(body.map((row) => row.map(plainSpaces))).toEqual([
      ['B00012', 'Awa Diop', 'delinquent.debtorType.individual', '30,00 €', '40 days', '+34 600 111 222', ''],
      ['A00005', 'Familia Ndiaye', 'delinquent.debtorType.family', '1100,50 €', '400 days', 'moussa@example.org', ''],
    ])
  })
})

describe('buildDelinquentExcelCsv', () => {
  it('writes one row per debtor with the debt as a number and a blank paid column', () => {
    const lines = buildDelinquentExcelCsv(report, t).split('\n')

    expect(lines).toHaveLength(3)
    expect(lines[0]).toBe(
      'delinquent.table.memberNumber;delinquent.table.debtor;delinquent.table.type;delinquent.table.contact;delinquent.table.totalDebt (€);delinquent.table.oldestDebt;delinquent.table.lastPayment;delinquent.table.paid'
    )
    expect(lines[1]).toBe(
      'B00012;Awa Diop;delinquent.debtorType.individual;"=""+34 600 111 222""";30,00;40 days;;'
    )
    expect(lines[2]).toBe(
      'A00005;Familia Ndiaye;delinquent.debtorType.family;moussa@example.org;1100,50;400 days;;'
    )
  })
})
