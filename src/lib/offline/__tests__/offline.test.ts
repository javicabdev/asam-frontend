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

  it('keeps the saved data when the session ends on its own', () => {
    const clear = vi.spyOn(offlineStore, 'clear')
    login('admin')

    // Same store action used by the inactivity timeout and by an expired token
    useAuthStore.getState().logout()

    expect(clear).not.toHaveBeenCalled()
    expect(isOfflineReadEnabled()).toBe(false)
  })

  it('wipes the saved data when someone who is not an administrator signs in', () => {
    const clear = vi.spyOn(offlineStore, 'clear')
    login('admin')
    useAuthStore.getState().logout()

    login('user')

    expect(clear).toHaveBeenCalledTimes(1)
  })
})
