import { describe, expect, it } from 'vitest'
import type { Member } from '@/graphql/generated/operations'
import { buildMembersCsv } from '../csvExport'

const member = (overrides: Partial<Member> = {}): Partial<Member> => ({
  numero_socio: 'B00007',
  nombre: 'Awa',
  apellidos: 'Diop',
  documento_identidad: 'X1234567L',
  correo_electronico: 'awa@example.org',
  telefonos: [{ numero_telefono: '600 111 222' }],
  poblacion: 'Sabadell',
  provincia: 'Barcelona',
  codigo_postal: '08201',
  tipo_membresia: 'INDIVIDUAL',
  estado: 'ACTIVE',
  fecha_alta: '2026-03-01T10:00:00Z',
  fecha_baja: null,
  ...overrides,
} as Partial<Member>)

const dataRow = (csv: string) => csv.split('\n')[1]

describe('buildMembersCsv', () => {
  it('writes a header and one comma-separated row per member', () => {
    const csv = buildMembersCsv([member()])

    expect(csv.split('\n')).toHaveLength(2)
    expect(csv.split('\n')[0]).toBe(
      'Nº Socio,Nombre,Apellido 1,Apellido 2,Documento,Email,Teléfono,Población,Provincia,Código Postal,Tipo,Estado,Fecha Alta,Fecha Baja'
    )
    expect(dataRow(csv)).toBe(
      'B00007,Awa,Diop,,X1234567L,awa@example.org,600 111 222,Sabadell,Barcelona,08201,Individual,Activo,01/03/2026,'
    )
  })

  it('lists every phone of the member', () => {
    const csv = buildMembersCsv([
      member({ telefonos: [{ numero_telefono: '600 111 222' }, { numero_telefono: '611 222 333' }] } as Partial<Member>),
    ])

    expect(dataRow(csv)).toContain('600 111 222 / 611 222 333')
  })

  it('quotes values that contain the delimiter or quotes', () => {
    const commas = buildMembersCsv([member({ poblacion: 'Sabadell, centro', nombre: 'Awa "Mame"' })])
    expect(dataRow(commas)).toContain('"Sabadell, centro"')
    expect(dataRow(commas)).toContain('"Awa ""Mame"""')

    const semicolons = buildMembersCsv([member({ poblacion: 'Sabadell; centro' })], { delimiter: ';' })
    expect(dataRow(semicolons)).toContain('"Sabadell; centro"')
  })

  it('leaves the header out when asked', () => {
    expect(buildMembersCsv([member()], { includeHeaders: false }).split('\n')).toHaveLength(1)
  })

  describe('for Excel', () => {
    const excel = (overrides: Partial<Member> = {}) =>
      dataRow(buildMembersCsv([member(overrides)], { delimiter: ';', excelSafe: true })).split(';')

    it('separates columns with semicolons', () => {
      expect(excel()).toHaveLength(14)
    })

    it('keeps the leading zero of the postal code and the prefix of a phone', () => {
      expect(excel()[9]).toBe('"=""08201"""')
      expect(
        excel({ telefonos: [{ numero_telefono: '+34 600 111 222' }] } as Partial<Member>)[6]
      ).toBe('"=""+34 600 111 222"""')
    })

    it('never lets a cell run as a formula', () => {
      expect(excel({ nombre: '=HYPERLINK("http://example.org")' })[1]).toBe(
        '"\'=HYPERLINK(""http://example.org"")"'
      )
      expect(excel({ apellidos: '@Diop' })[2]).toBe("'@Diop")
    })

    it('leaves ordinary text and dates untouched', () => {
      const cells = excel()
      expect(cells[0]).toBe('B00007')
      expect(cells[1]).toBe('Awa')
      expect(cells[12]).toBe('01/03/2026')
    })
  })
})
