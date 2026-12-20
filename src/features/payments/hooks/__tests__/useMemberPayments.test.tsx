import type { ReactNode } from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { of } from 'rxjs'
import { useMemberPayments } from '../useMemberPayments'

const setup = (waitForFirstPayment: boolean) => {
  let requests = 0
  const link = new ApolloLink(() => {
    requests += 1
    return of({ data: { getMemberPayments: [] } })
  })
  const client = new ApolloClient({
    link,
    cache: new InMemoryCache(),
    defaultOptions: { watchQuery: { errorPolicy: 'all' }, query: { errorPolicy: 'all' } },
  })
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ApolloProvider client={client}>{children}</ApolloProvider>
  )

  renderHook(() => useMemberPayments('1', 'INDIVIDUAL', false, waitForFirstPayment), { wrapper })

  return { getRequests: () => requests }
}

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe('useMemberPayments polling', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('fetches once and does not poll a member without payments by default', async () => {
    const { getRequests } = setup(false)

    await advance(10_000)

    expect(getRequests()).toBe(1)
  })

  it('polls for the first payment but gives up after 30 seconds', async () => {
    const { getRequests } = setup(true)

    await advance(5_000)
    expect(getRequests()).toBeGreaterThan(3)

    await advance(30_000)
    const requestsAfterLimit = getRequests()

    await advance(10_000)
    expect(getRequests()).toBe(requestsAfterLimit)
  })
})
