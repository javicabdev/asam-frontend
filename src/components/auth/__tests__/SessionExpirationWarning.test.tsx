import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render } from '@testing-library/react'
import { useAuthStore } from '@/stores/authStore'
import { SessionExpirationWarning } from '../SessionExpirationWarning'

const navigate = vi.fn()

vi.mock('react-router', () => ({
  useNavigate: () => navigate,
}))

const signInWithExpiredToken = () => {
  useAuthStore.setState({
    user: { id: '1', username: 'admin', role: 'admin' } as never,
    accessToken: 'old-access',
    refreshToken: 'old-refresh',
    expiresAt: new Date(Date.now() - 60 * 1000).toISOString(),
    isAuthenticated: true,
  })
}

const setOnline = (online: boolean) => {
  vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(online)
}

describe('SessionExpirationWarning', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    navigate.mockClear()
    signInWithExpiredToken()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    useAuthStore.getState().logout()
  })

  it('logs out when the access token has expired and there is a connection', () => {
    setOnline(true)
    render(<SessionExpirationWarning />)

    act(() => {
      vi.advanceTimersByTime(30 * 1000)
    })

    expect(useAuthStore.getState().isAuthenticated).toBe(false)
    expect(navigate).toHaveBeenCalledWith('/login', expect.anything())
  })

  it('keeps the session while there is no connection', () => {
    setOnline(false)
    render(<SessionExpirationWarning />)

    act(() => {
      vi.advanceTimersByTime(5 * 60 * 1000)
    })

    expect(useAuthStore.getState().isAuthenticated).toBe(true)
    expect(navigate).not.toHaveBeenCalled()
  })
})
