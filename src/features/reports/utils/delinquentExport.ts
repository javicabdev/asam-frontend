import type { TFunction } from 'i18next'
import type { Debtor, DelinquentReportResponse } from '../types'
import { formatCurrency, formatDate } from './delinquentFormatters'
import { buildExcelCsv, downloadCsv, toExcelAmount } from '@/lib/export/excelCsv'

/**
 * Obtiene el nombre del deudor
 */
function getDebtorName(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return `${debtor.member.firstName} ${debtor.member.lastName}`
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return debtor.family.familyName
  }
  return '-'
}

/**
 * Obtiene el número de socio del deudor
 */
function getDebtorMemberNumber(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return debtor.member.memberNumber
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return debtor.family.primaryMember.memberNumber
  }
  return '-'
}

/**
 * Obtiene la información de contacto del deudor (teléfono prioritario)
 */
function getDebtorContact(debtor: Debtor): string {
  if (debtor.type === 'INDIVIDUAL' && debtor.member) {
    return debtor.member.phone || debtor.member.email || '-'
  } else if (debtor.type === 'FAMILY' && debtor.family) {
    return (
      debtor.family.primaryMember.phone ||
      debtor.family.primaryMember.email ||
      '-'
    )
  }
  return '-'
}

/**
 * Head and body of the PDF table. The last column is left blank so a
 * volunteer can tick or date each payment on paper.
 */
export function buildDelinquentPdfTable(
  data: DelinquentReportResponse,
  t: TFunction<'reports'>
): { head: string[]; body: string[][] } {
  return {
    head: [
      t('delinquent.table.memberNumber'),
      t('delinquent.table.debtor'),
      t('delinquent.table.type'),
      t('delinquent.table.totalDebt'),
      t('delinquent.table.oldestDebt'),
      t('delinquent.table.contact'),
      t('delinquent.table.paid'),
    ],
    body: data.debtors.map((debtor) => [
      getDebtorMemberNumber(debtor),
      getDebtorName(debtor),
      t(`delinquent.debtorType.${debtor.type.toLowerCase()}`),
      formatCurrency(debtor.totalDebt),
      t('delinquent.table.daysOverdue', { count: debtor.oldestDebtDays }),
      getDebtorContact(debtor),
      '',
    ]),
  }
}

// Position of the debt amount in the Excel rows
const EXCEL_DEBT_COLUMN = 4

/**
 * Text of the Excel file: one row per debtor, the debt as a number that can
 * be added up, and a blank column to note who has paid.
 */
export function buildDelinquentExcelCsv(
  data: DelinquentReportResponse,
  t: TFunction<'reports'>
): string {
  const headers = [
    t('delinquent.table.memberNumber'),
    t('delinquent.table.debtor'),
    t('delinquent.table.type'),
    t('delinquent.table.contact'),
    `${t('delinquent.table.totalDebt')} (€)`,
    t('delinquent.table.oldestDebt'),
    t('delinquent.table.lastPayment'),
    t('delinquent.table.paid'),
  ]

  const rows = data.debtors.map((debtor) => [
    getDebtorMemberNumber(debtor),
    getDebtorName(debtor),
    t(`delinquent.debtorType.${debtor.type.toLowerCase()}`),
    getDebtorContact(debtor),
    toExcelAmount(debtor.totalDebt),
    t('delinquent.table.daysOverdue', { count: debtor.oldestDebtDays }),
    debtor.lastPaymentDate ? formatDate(debtor.lastPaymentDate) : '',
    '',
  ])

  return buildExcelCsv([headers, ...rows], [EXCEL_DEBT_COLUMN])
}

/**
 * Exporta el informe a PDF.
 * jsPDF se descarga al exportar por primera vez, no al abrir la página.
 */
export async function exportToPDF(
  data: DelinquentReportResponse,
  t: TFunction<'reports'>
): Promise<void> {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ])
  const doc = new jsPDF()

  // Título
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(t('delinquent.title'), 14, 20)

  // Fecha de generación
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(
    `${t('delinquent.generatedAt')}: ${formatDate(data.generatedAt)}`,
    14,
    28
  )

  // Resumen
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(t('delinquent.summary.title'), 14, 38)

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(
    `${t('delinquent.summary.totalDebtors')}: ${data.summary.totalDebtors}`,
    14,
    45
  )
  doc.text(
    `${t('delinquent.summary.totalDebt')}: ${formatCurrency(data.summary.totalDebtAmount)}`,
    14,
    52
  )
  doc.text(
    `${t('delinquent.summary.avgDaysOverdue')}: ${t('delinquent.table.daysOverdue', { count: data.summary.averageDaysOverdue })}`,
    14,
    59
  )

  const table = buildDelinquentPdfTable(data, t)
  const paidColumn = table.head.length - 1

  autoTable(doc, {
    startY: 70,
    head: [table.head],
    body: table.body,
    // A paper list: ruled cells and rows tall enough to write on
    theme: 'grid',
    styles: { fontSize: 9, minCellHeight: 9, valign: 'middle' },
    headStyles: { fillColor: [244, 67, 54] },
    columnStyles: { [paidColumn]: { cellWidth: 28 } },
  })

  // Guardar
  const dateStr = new Date().toISOString().split('T')[0]
  const filename = t('delinquent.export.pdfFilename').replace('{{date}}', dateStr)

  doc.save(filename)
}

/**
 * Exports the report as a file Excel opens in columns, with a blank column to
 * note who has paid.
 */
export function exportToExcel(data: DelinquentReportResponse, t: TFunction<'reports'>): void {
  const dateStr = new Date().toISOString().split('T')[0]
  const filename = t('delinquent.export.csvFilename').replace('{{date}}', dateStr)

  downloadCsv(buildDelinquentExcelCsv(data, t), filename)
}
