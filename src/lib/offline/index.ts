import { useAuthStore } from '@/stores/authStore'
import { createOfflineStore } from './offlineStore'

/**
 * Query answers saved on this device for offline reading.
 *
 * Decisions (2026-12-20): everything an administrator has opened may be kept,
 * only for administrators. It is wiped when the administrator logs out by hand;
 * a session that ends on its own (inactivity, expired token) keeps the data.
 */
export const offlineStore = createOfflineStore()

export const isOfflineReadEnabled = (): boolean => {
  const { isAuthenticated, user } = useAuthStore.getState()
  return isAuthenticated && user?.role === 'admin'
}

export const clearOfflineData = (): Promise<void> =>
  offlineStore
    .clear()
    .catch((error: unknown) => console.warn('[offline] Could not clear saved data', error))

// The device may be shared: when someone who is not an administrator signs in,
// nothing saved by an administrator may stay on it.
useAuthStore.subscribe((state, previousState) => {
  const signedInAsNonAdmin =
    state.user !== previousState.user && state.user !== null && state.user.role !== 'admin'

  if (signedInAsNonAdmin) {
    void clearOfflineData()
  }
})
