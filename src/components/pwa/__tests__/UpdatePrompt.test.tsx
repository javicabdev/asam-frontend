import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { UpdatePrompt } from '../UpdatePrompt'
import { useServiceWorkerUpdate } from '@/hooks/useServiceWorkerUpdate'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

vi.mock('@/hooks/useServiceWorkerUpdate', () => ({
  useServiceWorkerUpdate: vi.fn(),
}))

const mockedHook = vi.mocked(useServiceWorkerUpdate)

const setup = (needRefresh: boolean) => {
  const update = vi.fn().mockResolvedValue(undefined)
  const dismiss = vi.fn()
  mockedHook.mockReturnValue({ needRefresh, update, dismiss })
  render(<UpdatePrompt />)
  return { update, dismiss }
}

describe('UpdatePrompt', () => {
  beforeEach(() => {
    mockedHook.mockReset()
  })

  it('stays hidden while no new version is waiting', () => {
    setup(false)
    expect(screen.queryByText('pwa.update.message')).not.toBeInTheDocument()
  })

  it('shows the notice when a new version is waiting', () => {
    setup(true)
    expect(screen.getByText('pwa.update.message')).toBeInTheDocument()
  })

  it('activates the new version when the user clicks update', async () => {
    const { update } = setup(true)
    await userEvent.click(screen.getByRole('button', { name: 'pwa.update.action' }))
    expect(update).toHaveBeenCalledOnce()
  })

  it('hides the notice when the user dismisses it', async () => {
    const { dismiss } = setup(true)
    await userEvent.click(screen.getByRole('button', { name: 'pwa.update.dismiss' }))
    expect(dismiss).toHaveBeenCalledOnce()
  })
})
