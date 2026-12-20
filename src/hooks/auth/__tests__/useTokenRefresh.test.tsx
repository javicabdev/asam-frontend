import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { createApolloTestClient } from '@/test/apolloTestClient'
import { useAuthStore } from '@/stores/authStore'
import { useTokenRefresh } from '../useTokenRefresh'

vi.mock('notistack', () => ({
  useSnackbar: () => ({ enqueueSnackbar: vi.fn() }),
}))

const inOneMinute = () => new Date(Date.now() + 60 * 1000).toISOString()

const signInWithTokenAboutToExpire = () => {
  useAuthStore.setState({
    user: { id: '1', username: 'admin', role: 'admin' } as never,
    accessToken: 'old-access',
    refreshToken: 'old-refresh',
    expiresAt: inOneMinute(),
    isAuthenticated: true,
  })
}

describe('useTokenRefresh', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.spyOn(console, 'log').mockImplementation(() => undefined)
    signInWithTokenAboutToExpire()
  })

  afterEach(() => {
    useAuthStore.getState().logout()
    vi.restoreAllMocks()
  })

  it('stores the new tokens when the server renews the session', async () => {
    const { wrapper, operations } = createApolloTestClient(() => ({
      data: {
        refreshToken: {
          __typename: 'TokenResponse',
          accessToken: 'new-access',
          refreshToken: 'new-refresh',
          expiresAt: '2030-01-01T00:00:00Z',
        },
      },
    }))

    renderHook(() => useTokenRefresh(), { wrapper })

    await waitFor(() => expect(useAuthStore.getState().accessToken).toBe('new-access'))
    expect(operations[0].operationName).toBe('RefreshToken')
    expect(useAuthStore.getState().isAuthenticated).toBe(true)
  })

  it('keeps the session when the renewal fails because there is no connection', async () => {
    const { wrapper, operations } = createApolloTestClient(() => new TypeError('Failed to fetch'))

    renderHook(() => useTokenRefresh(), { wrapper })

    await waitFor(() => expect(operations).toHaveLength(1))
    await new Promise((resolve) => setTimeout(resolve, 20))

    expect(useAuthStore.getState().isAuthenticated).toBe(true)
    expect(useAuthStore.getState().refreshToken).toBe('old-refresh')
  })

  it('logs out when the server rejects the renewal', async () => {
    const { wrapper } = createApolloTestClient(() => ({
      errors: [{ message: 'invalid refresh token', extensions: { code: 'UNAUTHENTICATED' } }],
    }))

    renderHook(() => useTokenRefresh(), { wrapper })

    await waitFor(() => expect(useAuthStore.getState().isAuthenticated).toBe(false))
  })
})
