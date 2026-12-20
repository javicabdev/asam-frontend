import { describe, expect, it } from 'vitest'
import { buildExcelCsv, toExcelAmount, toExcelText } from '../excelCsv'

describe('toExcelText', () => {
  it('keeps leading zeros and phone prefixes as text', () => {
    expect(toExcelText('08201')).toBe('="08201"')
    expect(toExcelText('+34 600 111 222')).toBe('="+34 600 111 222"')
  })

  it('never lets a cell run as a formula', () => {
    expect(toExcelText('=SUM(A1:A9)')).toBe("'=SUM(A1:A9)")
    expect(toExcelText('@cmd')).toBe("'@cmd")
    expect(toExcelText('-')).toBe("'-")
  })

  it('leaves ordinary text untouched', () => {
    expect(toExcelText('Awa Diop')).toBe('Awa Diop')
    expect(toExcelText('600 111 222')).toBe('600 111 222')
    expect(toExcelText('')).toBe('')
  })
})

describe('toExcelAmount', () => {
  it('writes two decimals with a comma and no thousands separator', () => {
    expect(toExcelAmount(30)).toBe('30,00')
    expect(toExcelAmount(1234.5)).toBe('1234,50')
  })
})

describe('buildExcelCsv', () => {
  it('separates cells with semicolons and rows with new lines', () => {
    expect(buildExcelCsv([['Name', 'Debt'], ['Awa', '30,00']])).toBe('Name;Debt\nAwa;30,00')
  })

  it('quotes cells that contain a semicolon, a quote or a new line', () => {
    expect(buildExcelCsv([['Sabadell; centro', 'Awa "Mame"', 'two\nlines']])).toBe(
      '"Sabadell; centro";"Awa ""Mame""";"two\nlines"'
    )
  })

  it('protects text cells but leaves numeric columns as numbers', () => {
    expect(buildExcelCsv([['08201', '-12,50']], [1])).toBe('"=""08201""";-12,50')
  })
})
