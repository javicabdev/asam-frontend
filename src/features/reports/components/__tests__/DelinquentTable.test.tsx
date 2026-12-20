import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { DelinquentTable } from '../DelinquentTable'
import type { Debtor } from '../../types'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) =>
      options ? `${key} ${JSON.stringify(options)}` : key,
    i18n: { language: 'es' },
  }),
}))

let phoneScreen = false

vi.mock('@/hooks/useResponsiveGrid', () => ({
  useResponsiveGrid: () => ({
    columnVisibilityModel: {},
    onColumnVisibilityModelChange: vi.fn(),
    isBelow: () => phoneScreen,
    singleLineDensity: 'standard',
  }),
}))

const debtor = (phone: string | null): Debtor => ({
  memberId: '7',
  type: 'INDIVIDUAL',
  member: { id: '7', memberNumber: 'B00007', firstName: 'Awa', lastName: 'Diop', phone },
  pendingPayments: [],
  totalDebt: 30,
  oldestDebtDays: 10,
  oldestDebtDate: '2026-01-01T00:00:00Z',
})

describe('DelinquentTable WhatsApp reminder', () => {
  let open: ReturnType<typeof vi.fn>

  beforeEach(() => {
    phoneScreen = false
    open = vi.fn()
    vi.stubGlobal('open', open)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('opens WhatsApp with the reminder for the debtor and does not open the debt details', async () => {
    const onViewDetails = vi.fn()
    render(<DelinquentTable debtors={[debtor('600 111 222')]} loading={false} onViewDetails={onViewDetails} />)

    await userEvent.click(await screen.findByRole('button', { name: 'delinquent.actions.sendWhatsApp' }))

    expect(open).toHaveBeenCalledTimes(1)
    const [url, target, features] = open.mock.calls[0] as [string, string, string]
    expect(url.startsWith('https://wa.me/34600111222?text=')).toBe(true)
    const message = decodeURIComponent(url.split('?text=')[1])
    expect(message).toContain('delinquent.whatsapp.message')
    expect(message).toContain('"name":"Awa"')
    expect(message).toMatch(/"amount":"30,00\s€"/)
    expect(target).toBe('_blank')
    expect(features).toBe('noopener,noreferrer')
    expect(onViewDetails).not.toHaveBeenCalled()
  })

  it('shows the reminder on the phone card itself, outside the actions menu', async () => {
    phoneScreen = true
    const onViewDetails = vi.fn()
    render(<DelinquentTable debtors={[debtor('600 111 222')]} loading={false} onViewDetails={onViewDetails} />)

    await userEvent.click(screen.getByRole('button', { name: 'delinquent.actions.sendWhatsApp' }))

    expect(open).toHaveBeenCalledTimes(1)
    expect(onViewDetails).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'delinquent.table.actions' }))
    expect(screen.getAllByRole('menuitem')).toHaveLength(2)
  })

  it('disables the reminder and says why when the debtor has no usable phone', async () => {
    render(<DelinquentTable debtors={[debtor(null)]} loading={false} onViewDetails={vi.fn()} />)

    expect(await screen.findByRole('button', { name: 'delinquent.whatsapp.noPhone' })).toBeDisabled()
  })
})
