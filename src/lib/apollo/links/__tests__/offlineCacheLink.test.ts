import { describe, it, expect } from 'vitest'
import { ApolloClient, ApolloLink, InMemoryCache, gql } from '@apollo/client'
import { of, throwError } from 'rxjs'
import { createOfflineCacheLink } from '../offlineCacheLink'
import type { OfflineEntry, OfflineStore } from '@/lib/offline/offlineStore'

const MEMBER_QUERY = gql`
  query GetMemberName($id: ID!) {
    memberName(id: $id)
  }
`

const RENAME_MUTATION = gql`
  mutation RenameMember($id: ID!) {
    renameMember(id: $id)
  }
`

const createMemoryStore = () => {
  const entries = new Map<string, OfflineEntry>()
  const store: OfflineStore = {
    get: (key) => Promise.resolve(entries.get(key)),
    set: (key, entry) => {
      entries.set(key, entry)
      return Promise.resolve()
    },
    clear: () => {
      entries.clear()
      return Promise.resolve()
    },
  }
  return { store, entries }
}

const setup = ({ enabled = true } = {}) => {
  const { store, entries } = createMemoryStore()
  const network: { online: boolean; failure: Error } = {
    online: true,
    failure: new TypeError('Failed to fetch'),
  }

  const serverLink = new ApolloLink((operation) =>
    network.online
      ? of({ data: { memberName: `Member ${operation.variables.id}`, renameMember: true } })
      : throwError(() => network.failure)
  )

  const client = new ApolloClient({
    link: ApolloLink.from([createOfflineCacheLink({ store, isEnabled: () => enabled }), serverLink]),
    cache: new InMemoryCache(),
    defaultOptions: { watchQuery: { errorPolicy: 'all' }, query: { errorPolicy: 'all' } },
  })

  const fetchMember = (id: string) =>
    client.query({ query: MEMBER_QUERY, variables: { id }, fetchPolicy: 'network-only' })

  return { client, entries, network, fetchMember }
}

describe('offlineCacheLink', () => {
  it('serves the saved answer of a query when the connection fails', async () => {
    const { network, fetchMember } = setup()

    await fetchMember('1')
    network.online = false
    const result = await fetchMember('1')

    expect(result.error).toBeUndefined()
    expect(result.data).toEqual({ memberName: 'Member 1' })
  })

  it('fails as usual for a query that was never opened with connection', async () => {
    const { network, fetchMember } = setup()

    await fetchMember('1')
    network.online = false
    const result = await fetchMember('2')

    expect(result.error).toBeInstanceOf(TypeError)
    expect(result.data).toBeUndefined()
  })

  it('neither saves nor serves anything when it is not enabled for the user', async () => {
    const { network, fetchMember, entries } = setup({ enabled: false })

    await fetchMember('1')
    network.online = false
    const result = await fetchMember('1')

    expect(entries.size).toBe(0)
    expect(result.error).toBeInstanceOf(TypeError)
  })

  it('does not hide server errors behind saved data', async () => {
    const { network, fetchMember } = setup()

    await fetchMember('1')
    network.online = false
    network.failure = new Error('Response not successful: Received status code 500')
    const result = await fetchMember('1')

    expect(result.error?.message).toContain('500')
  })

  it('never saves or replays mutations', async () => {
    const { client, network, entries } = setup()
    const rename = () => client.mutate({ mutation: RENAME_MUTATION, variables: { id: '1' } })

    await rename()
    expect(entries.size).toBe(0)

    network.online = false
    await expect(rename()).rejects.toBeInstanceOf(TypeError)
  })
})
