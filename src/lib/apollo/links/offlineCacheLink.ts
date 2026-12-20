import { ApolloLink } from '@apollo/client'
import { OperationTypeNode } from 'graphql'
import { Observable } from 'rxjs'
import type { OfflineStore } from '@/lib/offline/offlineStore'

interface OfflineCacheLinkOptions {
  store: OfflineStore
  /** Whether answers may be saved and served for the current user. */
  isEnabled: () => boolean
}

/**
 * A fetch that never reached the server rejects with a TypeError. HTTP error
 * statuses (ServerError) are real answers and are never replaced by saved data.
 */
const isConnectionFailure = (error: unknown): boolean => error instanceof TypeError

const getKey = (operation: ApolloLink.Operation): string =>
  `${operation.operationName ?? 'anonymous'}:${JSON.stringify(operation.variables ?? {})}`

/**
 * Offline read mode.
 *
 * Every successful query answer is saved on the device. When the same query
 * (same name and variables) later fails because there is no connection, the
 * saved answer is returned instead of the error, so screens opened before can
 * still be read offline. Mutations are never saved nor replayed.
 *
 * It works below Apollo's cache on purpose: many screens use `network-only`
 * for money data, and those would ignore a persisted Apollo cache.
 */
export const createOfflineCacheLink = ({ store, isEnabled }: OfflineCacheLinkOptions): ApolloLink =>
  new ApolloLink((operation, forward) => {
    if (operation.operationType !== OperationTypeNode.QUERY || !isEnabled()) {
      return forward(operation)
    }

    const key = getKey(operation)

    return new Observable<ApolloLink.Result>((observer) => {
      let active = true

      const subscription = forward(operation).subscribe({
        next: (result) => {
          if (result.data && !result.errors?.length && isEnabled()) {
            store
              .set(key, { data: result.data, savedAt: new Date().toISOString() })
              .catch((error: unknown) => console.warn('[offline] Could not save query', error))
          }
          observer.next(result)
        },
        error: (error: unknown) => {
          if (!isConnectionFailure(error)) {
            observer.error(error)
            return
          }

          store
            .get(key)
            .catch(() => undefined)
            .then((entry) => {
              if (!active) return

              if (!entry || !isEnabled()) {
                observer.error(error)
                return
              }

              observer.next({
                data: entry.data as ApolloLink.Result['data'],
                extensions: { offline: { savedAt: entry.savedAt } },
              })
              observer.complete()
            })
            .catch((unexpected: unknown) => observer.error(unexpected))
        },
        complete: () => observer.complete(),
      })

      return () => {
        active = false
        subscription.unsubscribe()
      }
    })
  })
