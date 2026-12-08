import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import {
  GetNextMemberNumberDocument
} from '@/graphql/generated/operations'

interface UseNextMemberNumberOptions {
  isFamily: boolean
  skip?: boolean
}

interface UseNextMemberNumberResult {
  memberNumber: string | null
  loading: boolean
  error: Error | undefined
  refetch: () => void
}

/**
 * Hook to get the next available member number based on membership type
 * @param options - Configuration options for the hook
 * @returns Object containing the member number, loading state, error, and refetch function
 */
export function useNextMemberNumber({
  isFamily,
  skip = false,
}: UseNextMemberNumberOptions): UseNextMemberNumberResult {
  const { data, loading, error, refetch } = useQuery(GetNextMemberNumberDocument, {
    variables: { isFamily },
    skip,
    // Don't cache this query as we always want fresh data
    fetchPolicy: 'no-cache',
    // Disable automatic error reporting to console
    errorPolicy: 'ignore',
  })

  // Random suffix for the fallback value, drawn once so it stays stable across renders
  const [fallbackSuffix] = useState(() => Math.floor(Math.random() * 90000) + 10000) // 10000-99999

  // If query fails, generate a fallback value
  const getFallbackNumber = (): string => {
    const prefix = isFamily ? 'A' : 'B'
    return `${prefix}${fallbackSuffix}`
  }

  const memberNumberData = data?.getNextMemberNumber
  const memberNumber = memberNumberData || (error ? getFallbackNumber() : null)

  return {
    memberNumber,
    loading,
    error: error || undefined,
    refetch: () => {
      void refetch()
    },
  }
}
