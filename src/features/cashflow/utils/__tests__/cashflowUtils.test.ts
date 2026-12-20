import { describe, expect, it } from 'vitest'
import { createCashFlowSchema, repatriationSchema } from '../validation'
import {
  getCategoryFromType,
  getExpenseTypes,
  getIncomeTypes,
  getOperationTypeConfig,
} from '../operationTypes'
import { formatAmount, formatCurrency, getAmountColor } from '../formatters'
import { OperationType } from '../../types'

const yesterday = () => new Date(Date.now() - 24 * 60 * 60 * 1000)
const tomorrow = () => new Date(Date.now() + 24 * 60 * 60 * 1000)

const validTransaction = () => ({
  date: yesterday(),
  operationType: OperationType.INGRESO_DONACION,
  amount: 100,
  detail: 'Donation from a neighbour',
  memberId: null,
})

const errorsOf = async (schema: typeof createCashFlowSchema | typeof repatriationSchema, value: unknown) => {
  try {
    await schema.validate(value, { abortEarly: false })
    return []
  } catch (err) {
    return (err as { errors: string[] }).errors
  }
}

describe('cash flow transaction validation', () => {
  it('accepts a complete income and a complete expense', async () => {
    expect(await errorsOf(createCashFlowSchema, validTransaction())).toEqual([])
    expect(
      await errorsOf(createCashFlowSchema, {
        ...validTransaction(),
        operationType: OperationType.GASTO_BANCARIO,
        amount: -12.5,
      })
    ).toEqual([])
  })

  it('rejects an amount of zero', async () => {
    const errors = await errorsOf(createCashFlowSchema, { ...validTransaction(), amount: 0 })
    expect(errors).toContain('El importe debe ser mayor que 0')
  })

  it('rejects amounts outside the allowed range', async () => {
    expect(await errorsOf(createCashFlowSchema, { ...validTransaction(), amount: 1_000_000 })).toHaveLength(1)
    expect(await errorsOf(createCashFlowSchema, { ...validTransaction(), amount: -1_000_000 })).toHaveLength(1)
  })

  it('rejects a future date', async () => {
    const errors = await errorsOf(createCashFlowSchema, { ...validTransaction(), date: tomorrow() })
    expect(errors).toContain('La fecha no puede ser futura')
  })

  it('requires a concept of at least three characters', async () => {
    const errors = await errorsOf(createCashFlowSchema, { ...validTransaction(), detail: 'ab' })
    expect(errors).toContain('El concepto debe tener al menos 3 caracteres')
  })

  it('rejects an unknown operation type', async () => {
    const errors = await errorsOf(createCashFlowSchema, { ...validTransaction(), operationType: 'PRESTAMO' })
    expect(errors).toContain('Tipo de operación inválido')
  })

  it('requires a member only for repatriations', async () => {
    const repatriation = {
      ...validTransaction(),
      operationType: OperationType.GASTO_REPATRIACION,
      amount: -1500,
    }

    expect(await errorsOf(createCashFlowSchema, repatriation)).toContain(
      'Debes seleccionar un socio para repatriaciones'
    )
    expect(await errorsOf(createCashFlowSchema, { ...repatriation, memberId: '7' })).toEqual([])
  })
})

describe('repatriation validation', () => {
  const validRepatriation = () => ({
    date: yesterday(),
    memberId: '7',
    amount: -1500,
    detail: 'Repatriation of member B00007',
  })

  it('accepts the default repatriation expense', async () => {
    expect(await errorsOf(repatriationSchema, validRepatriation())).toEqual([])
  })

  it('requires a member', async () => {
    const errors = await errorsOf(repatriationSchema, { ...validRepatriation(), memberId: '' })
    expect(errors).toContain('Debes seleccionar un socio')
  })

  it('rejects a positive amount, because a repatriation is an expense', async () => {
    const errors = await errorsOf(repatriationSchema, { ...validRepatriation(), amount: 1500 })
    expect(errors).toHaveLength(1)
  })

  it('rejects an expense under 100 euros', async () => {
    const errors = await errorsOf(repatriationSchema, { ...validRepatriation(), amount: -50 })
    expect(errors).toContain('El importe mínimo es 100€')
  })
})

describe('operation types', () => {
  it('does not offer the member fee as a manual income, because payments create it', () => {
    expect(getIncomeTypes()).toEqual([OperationType.INGRESO_DONACION, OperationType.INGRESO_OTRO])
  })

  it('lists every expense type', () => {
    expect(getExpenseTypes()).toEqual([
      OperationType.GASTO_REPATRIACION,
      OperationType.GASTO_ADMINISTRATIVO,
      OperationType.GASTO_BANCARIO,
      OperationType.GASTO_AYUDA,
      OperationType.GASTO_OTRO,
    ])
  })

  it('tells income from expense', () => {
    expect(getCategoryFromType(OperationType.INGRESO_CUOTA)).toBe('INGRESO')
    expect(getCategoryFromType(OperationType.GASTO_AYUDA)).toBe('GASTO')
  })

  it('defaults a repatriation to an expense of 1500 euros linked to a member', () => {
    const config = getOperationTypeConfig(OperationType.GASTO_REPATRIACION)
    expect(config.defaultAmount).toBe(-1500)
    expect(config.requiresMember).toBe(true)
  })
})

describe('amount formatting', () => {
  it('shows income with a plus sign and expenses with a minus sign', () => {
    expect(formatAmount(30)).toBe('+30,00 €')
    expect(formatAmount(-12345.5)).toBe('-12.345,50 €')
    expect(formatAmount(0)).toBe('+0,00 €')
  })

  it('shows totals without a sign', () => {
    expect(formatCurrency(-12345.5)).toBe('12.345,50 €')
  })

  it('colours income green and expenses red', () => {
    expect(getAmountColor(10)).toBe('#4caf50')
    expect(getAmountColor(-10)).toBe('#f44336')
  })
})
