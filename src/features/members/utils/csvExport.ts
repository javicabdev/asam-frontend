import { Member } from '@/graphql/generated/operations'

export interface CsvExportOptions {
  filename?: string
  includeHeaders?: boolean
  delimiter?: string
  dateFormat?: 'ISO' | 'ES'
  /** Keep Excel from reinterpreting cells: leading zeros, phone prefixes and formulas. */
  excelSafe?: boolean
}

const defaultOptions: CsvExportOptions = {
  filename: 'socios_export',
  includeHeaders: true,
  delimiter: ',',
  dateFormat: 'ES',
  excelSafe: false,
}

/**
 * Formats a date for CSV export
 */
const formatDate = (date: string | null | undefined, format: 'ISO' | 'ES' = 'ES'): string => {
  if (!date) return ''

  const dateObj = new Date(date)
  if (isNaN(dateObj.getTime())) return ''

  if (format === 'ISO') {
    return dateObj.toISOString().split('T')[0]
  }

  // Spanish format dd/mm/yyyy
  const day = dateObj.getDate().toString().padStart(2, '0')
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0')
  const year = dateObj.getFullYear()

  return `${day}/${month}/${year}`
}

/**
 * Escapes a string value for CSV
 */
const escapeCSVValue = (
  value: string | number | boolean | null | undefined,
  delimiter: string
): string => {
  if (value === null || value === undefined) return ''

  const stringValue = String(value)

  // If contains delimiter, quotes or newlines, wrap in quotes
  if (
    stringValue.includes(delimiter) ||
    stringValue.includes('"') ||
    stringValue.includes('\n') ||
    stringValue.includes('\r')
  ) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }

  return stringValue
}

// Digits that Excel would turn into a number: "08201" loses its zero, "+34600111222" its prefix
const NUMBER_LIKE_TEXT = /^[+0]\d[\d ]*$/
const FORMULA_START = /^[=+\-@\t\r]/

/**
 * Makes Excel show a cell exactly as written instead of reinterpreting it.
 */
const toExcelText = (value: string): string => {
  if (NUMBER_LIKE_TEXT.test(value)) return `="${value}"`
  // A cell that starts like a formula must never run as one
  if (FORMULA_START.test(value)) return `'${value}`
  return value
}

/**
 * Builds the CSV text for a list of members
 */
export const buildMembersCsv = (
  members: Partial<Member>[],
  options: CsvExportOptions = {}
): string => {
  const opts = { ...defaultOptions, ...options }
  const delimiter = opts.delimiter ?? ','
  const toCell = (value: string): string =>
    escapeCSVValue(opts.excelSafe ? toExcelText(value) : value, delimiter)

  // Define CSV headers
  const headers = [
    'Nº Socio',
    'Nombre',
    'Apellido 1',
    'Apellido 2',
    'Documento',
    'Email',
    'Teléfono',
    'Población',
    'Provincia',
    'Código Postal',
    'Tipo',
    'Estado',
    'Fecha Alta',
    'Fecha Baja',
  ]

  // Build CSV content
  const rows: string[] = []

  // Add headers if requested
  if (opts.includeHeaders) {
    rows.push(headers.map(toCell).join(delimiter))
  }

  // Add data rows
  members.forEach((member) => {
    const row = [
      member.numero_socio || '',
      member.nombre || '',
      member.apellidos || '',
      '', // apellido2 no existe en el modelo
      member.documento_identidad || '',
      member.correo_electronico || '',
      (member.telefonos ?? []).map((phone) => phone.numero_telefono).join(' / '),
      member.poblacion || '',
      member.provincia || '',
      member.codigo_postal || '',
      member.tipo_membresia === 'INDIVIDUAL' ? 'Individual' : 'Familiar',
      member.estado === 'ACTIVE' ? 'Activo' : 'Inactivo',
      formatDate(member.fecha_alta, opts.dateFormat),
      formatDate(member.fecha_baja, opts.dateFormat),
    ]

    rows.push(row.map(toCell).join(delimiter))
  })

  return rows.join('\n')
}

/**
 * Export members data to CSV
 */
export const exportMembersToCSV = (
  members: Partial<Member>[],
  options: CsvExportOptions = {}
): void => {
  const opts = { ...defaultOptions, ...options }
  const csvContent = buildMembersCsv(members, opts)

  // Create blob with UTF-8 BOM for Excel compatibility
  const BOM = '\uFEFF'
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })

  // Create download link
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)

  link.setAttribute('href', url)
  link.setAttribute('download', `${opts.filename}_${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  // Clean up
  setTimeout(() => URL.revokeObjectURL(url), 100)
}

/**
 * Export members to a CSV that Excel opens in columns, with cells kept as written
 */
export const exportMembersToExcel = (
  members: Partial<Member>[],
  options: Omit<CsvExportOptions, 'delimiter' | 'excelSafe'> = {}
): void => {
  // Excel splits columns on semicolons in Spanish and French locales
  exportMembersToCSV(members, {
    ...options,
    delimiter: ';',
    excelSafe: true,
    filename: options.filename || 'socios_excel',
  })
}
