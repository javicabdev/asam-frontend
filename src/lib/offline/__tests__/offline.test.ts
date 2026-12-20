import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAuthStore } from '@/stores/authStore'
import { isOfflineReadEnabled, offlineStore } from '../index'

const login = (role: 'admin' | 'user') =>
  useAuthStore.getState().login({
    user: { id: '1', username: 'someone', role, isActive: true, emailVerified: true },
    accessToken: 'access',
    refreshToken: 'refresh',
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
  })

describe('offline read mode', () => {
  beforeEach(() => {
    useAuthStore.getState().logout()
    vi.restoreAllMocks()
  })

  it('is enabled only for a signed-in administrator', () => {
    expect(isOfflineReadEnabled()).toBe(false)

    login('user')
    expect(isOfflineReadEnabled()).toBe(false)

    login('admin')
    expect(isOfflineReadEnabled()).toBe(true)
  })

  it('wipes the saved data when the session ends', () => {
    const clear = vi.spyOn(offlineStore, 'clear')
    login('admin')
    expect(clear).not.toHaveBeenCalled()

    useAuthStore.getState().logout()

    expect(clear).toHaveBeenCalledTimes(1)
  })
})
