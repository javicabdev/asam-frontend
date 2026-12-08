import { useCallback, useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000

interface SwRegistration {
  swUrl: string
  registration: ServiceWorkerRegistration
}

export interface ServiceWorkerUpdate {
  needRefresh: boolean
  update: () => Promise<void>
  dismiss: () => void
}

/**
 * Asks the browser to look for a new service worker. Skips the check when
 * offline or when the SW script cannot be fetched, so the installed app keeps
 * working without a connection.
 */
const checkForUpdate = async ({ swUrl, registration }: SwRegistration): Promise<void> => {
  if (registration.installing || !navigator.onLine) return

  try {
    const response = await fetch(swUrl, {
      cache: 'no-store',
      headers: { cache: 'no-store', 'cache-control': 'no-cache' },
    })
    if (response.status === 200) {
      await registration.update()
    }
  } catch {
    // Network hiccup: try again on the next trigger.
  }
}

/**
 * Registers the service worker and reports when a new version is waiting.
 * iOS standalone PWAs resume without navigating, so the browser never checks
 * for a new SW by itself: we check whenever the app comes back to the
 * foreground and once per hour while it stays open.
 */
export const useServiceWorkerUpdate = (): ServiceWorkerUpdate => {
  const [swRegistration, setSwRegistration] = useState<SwRegistration | null>(null)

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(swUrl, registration) {
      if (registration) {
        setSwRegistration({ swUrl, registration })
      }
    },
    onRegisterError(error) {
      console.error('Service worker registration failed', error)
    },
  })

  useEffect(() => {
    if (!swRegistration) return

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void checkForUpdate(swRegistration)
      }
    }

    const intervalId = window.setInterval(() => {
      void checkForUpdate(swRegistration)
    }, UPDATE_CHECK_INTERVAL_MS)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [swRegistration])

  const update = useCallback(async () => {
    // On a first visit the page is not controlled by any SW, so the new one
    // activates straight away: there is nothing waiting to skip and no
    // 'controlling' event to trigger the reload. A plain reload is enough there.
    const hasWaitingWorker = Boolean(swRegistration?.registration.waiting)
    if (hasWaitingWorker && navigator.serviceWorker.controller) {
      await updateServiceWorker(true)
      return
    }
    window.location.reload()
  }, [swRegistration, updateServiceWorker])
  const dismiss = useCallback(() => setNeedRefresh(false), [setNeedRefresh])

  return { needRefresh, update, dismiss }
}
