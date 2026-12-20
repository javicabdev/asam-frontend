import { useAuthStore } from '@/stores/authStore'
import { createOfflineStore } from './offlineStore'

/**
 * Query answers saved on this device for offline reading.
 *
 * Decision (2026-12-20): everything an administrator has opened may be kept,
 * only for administrators, and it is wiped when the session ends.
 */
export const offlineStore = createOfflineStore()

export const isOfflineReadEnabled = (): boolean => {
  const { isAuthenticated, user } = useAuthStore.getState()
  return isAuthenticated && user?.role === 'admin'
}

// Wipe the saved data as soon as the session ends, however it ends
// (logout button, idle timeout, expired refresh token).
useAuthStore.subscribe((state, previousState) => {
  if (previousState.isAuthenticated && !state.isAuthenticated) {
    offlineStore
      .clear()
      .catch((error: unknown) => console.warn('[offline] Could not clear saved data', error))
  }
})
