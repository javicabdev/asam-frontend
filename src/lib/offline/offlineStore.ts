/**
 * A saved query answer and when it was saved.
 */
export interface OfflineEntry {
  data: unknown
  savedAt: string
}

/**
 * Key-value storage for query answers kept on the device for offline reading.
 */
export interface OfflineStore {
  get(key: string): Promise<OfflineEntry | undefined>
  set(key: string, entry: OfflineEntry): Promise<void>
  clear(): Promise<void>
}

const isOfflineEntry = (value: unknown): value is OfflineEntry =>
  typeof value === 'object' && value !== null && 'data' in value && 'savedAt' in value

const DB_NAME = 'asam-offline'
const STORE_NAME = 'queries'

const toPromise = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'))
  })

const openDatabase = (): Promise<IDBDatabase> => {
  const request = indexedDB.open(DB_NAME, 1)
  request.onupgradeneeded = () => {
    request.result.createObjectStore(STORE_NAME)
  }
  return toPromise(request)
}

/**
 * IndexedDB-backed store. localStorage is not used because the whole member
 * list would not fit in its quota (about 5 MB).
 */
export const createIndexedDbStore = (): OfflineStore => {
  let database: Promise<IDBDatabase> | null = null

  const objectStore = async (mode: IDBTransactionMode): Promise<IDBObjectStore> => {
    database ??= openDatabase()
    return (await database).transaction(STORE_NAME, mode).objectStore(STORE_NAME)
  }

  return {
    get: async (key) => {
      const request: IDBRequest<unknown> = (await objectStore('readonly')).get(key)
      const value = await toPromise(request)
      return isOfflineEntry(value) ? value : undefined
    },
    set: async (key, entry) => {
      await toPromise((await objectStore('readwrite')).put(entry, key))
    },
    clear: async () => {
      await toPromise((await objectStore('readwrite')).clear())
    },
  }
}

/**
 * Store that keeps nothing, for browsers without IndexedDB (and for tests).
 */
export const createNoopStore = (): OfflineStore => ({
  get: () => Promise.resolve(undefined),
  set: () => Promise.resolve(),
  clear: () => Promise.resolve(),
})

export const createOfflineStore = (): OfflineStore =>
  typeof indexedDB === 'undefined' ? createNoopStore() : createIndexedDbStore()
