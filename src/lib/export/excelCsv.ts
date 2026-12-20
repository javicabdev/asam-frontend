// Excel splits columns on semicolons in Spanish and French locales
const DELIMITER = ';'
// The mark that makes Excel read the file as UTF-8
const UTF8_BOM = '\uFEFF'

// Digits that Excel would turn into a number: "08201" loses its zero, "+34600111222" its prefix
const NUMBER_LIKE_TEXT = /^[+0]\d[\d ]*$/
const FORMULA_START = /^[=+\-@\t\r]/

/** Makes Excel show a cell exactly as written instead of reinterpreting it. */
export function toExcelText(value: string): string {
  if (NUMBER_LIKE_TEXT.test(value)) return `="${value}"`
  // A cell that starts like a formula must never run as one
  if (FORMULA_START.test(value)) return `'${value}`
  return value
}

/** Amount as a number Excel can add up in Spanish and French locales: 1234.5 → "1234,50". */
export function toExcelAmount(amount: number): string {
  return amount.toFixed(2).replace('.', ',')
}

const escapeCell = (value: string): string =>
  /[;"\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value

/**
 * CSV text that Excel opens with one value per column. Cells are text and are
 * protected with `toExcelText`; pass amounts through `toExcelAmount` and list
 * their column in `numericColumns` to keep them as numbers.
 */
export function buildExcelCsv(rows: string[][], numericColumns: number[] = []): string {
  return rows
    .map((row) =>
      row
        .map((cell, column) => escapeCell(numericColumns.includes(column) ? cell : toExcelText(cell)))
        .join(DELIMITER)
    )
    .join('\n')
}

/** Downloads `content` as a CSV file. */
export function downloadCsv(content: string, filename: string): void {
  const blob = new Blob([UTF8_BOM + content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  setTimeout(() => URL.revokeObjectURL(url), 100)
}
