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

const debtor = (phone: string | null, email: string | null = null): Debtor => ({
  memberId: '7',
  type: 'INDIVIDUAL',
  member: { id: '7', memberNumber: 'B00007', firstName: 'Awa', lastName: 'Diop', phone, email },
  pendingPayments: [],
  totalDebt: 30,
  oldestDebtDays: 10,
  oldestDebtDate: '2026-01-01T00:00:00Z',
})

describe('DelinquentTable debt reminder', () => {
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
    expect(message).toContain('delinquent.reminder.message')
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

  it('opens the mail program with the reminder when the debtor has an address', async () => {
    render(
      <DelinquentTable debtors={[debtor(null, 'awa@example.org')]} loading={false} onViewDetails={vi.fn()} />
    )

    await userEvent.click(await screen.findByRole('button', { name: 'delinquent.actions.sendEmail' }))

    expect(open).toHaveBeenCalledTimes(1)
    const [url, target] = open.mock.calls[0] as [string, string]
    expect(url.startsWith('mailto:awa@example.org?subject=delinquent.reminder.emailSubject&body=')).toBe(true)
    expect(decodeURIComponent(url.split('&body=')[1])).toContain('"name":"Awa"')
    expect(target).toBe('_self')
    expect(screen.getByRole('button', { name: 'delinquent.reminder.noPhone' })).toBeDisabled()
  })

  it('offers both reminders when the debtor has a phone and an address', async () => {
    render(
      <DelinquentTable
        debtors={[debtor('600 111 222', 'awa@example.org')]}
        loading={false}
        onViewDetails={vi.fn()}
      />
    )

    expect(await screen.findByRole('button', { name: 'delinquent.actions.sendWhatsApp' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'delinquent.actions.sendEmail' })).toBeEnabled()
  })

  it('disables each reminder and says why when its contact data is missing', async () => {
    render(<DelinquentTable debtors={[debtor(null)]} loading={false} onViewDetails={vi.fn()} />)

    expect(await screen.findByRole('button', { name: 'delinquent.reminder.noPhone' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'delinquent.reminder.noEmail' })).toBeDisabled()
  })
})
