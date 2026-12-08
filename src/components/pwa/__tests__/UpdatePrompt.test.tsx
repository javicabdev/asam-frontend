import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { UpdatePrompt } from '../UpdatePrompt'
import { useServiceWorkerUpdate } from '@/hooks/useServiceWorkerUpdate'
import { fetchNewReleaseNotes } from '../releaseNotes'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: 'es' } }),
}))

vi.mock('../releaseNotes', () => ({
  fetchNewReleaseNotes: vi.fn(),
  localize: (text: { es: string }) => text.es,
}))

vi.mock('@/hooks/useServiceWorkerUpdate', () => ({
  useServiceWorkerUpdate: vi.fn(),
}))

const mockedHook = vi.mocked(useServiceWorkerUpdate)
const mockedFetchNotes = vi.mocked(fetchNewReleaseNotes)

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
    mockedFetchNotes.mockReset()
    mockedFetchNotes.mockResolvedValue([])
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

  it('hides the what\'s new button when there are no new notes', async () => {
    setup(true)
    await screen.findByText('pwa.update.message')
    expect(mockedFetchNotes).toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'pwa.update.whatsNew' })).not.toBeInTheDocument()
  })

  it('shows the new notes in a dialog when available', async () => {
    mockedFetchNotes.mockResolvedValue([
      { id: 2, date: '2026-12-09', items: [{ es: 'Nueva pantalla de pagos' }] },
    ])
    setup(true)
    await userEvent.click(await screen.findByRole('button', { name: 'pwa.update.whatsNew' }))
    expect(await screen.findByText(/Nueva pantalla de pagos/)).toBeInTheDocument()
  })
})
