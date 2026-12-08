import { CombinedGraphQLErrors, type ErrorLike } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import { useParams, useNavigate } from 'react-router'
import { useEffect } from 'react'
import { GET_MEMBER_QUERY } from '../api/queries'
import { Member } from '../types'

interface UseMemberDetailsResult {
  member: Member | null
  loading: boolean
  error: ErrorLike | undefined
  refetch: () => Promise<unknown>
  memberId: string | undefined
}

export function useMemberDetails(): UseMemberDetailsResult {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data, loading, error, refetch } = useQuery(
    GET_MEMBER_QUERY,
    {
      variables: { id: id || '' },
      skip: !id,
      fetchPolicy: 'cache-and-network',
    }
  )

  // Handle NOT_FOUND errors
  useEffect(() => {
    if (
      CombinedGraphQLErrors.is(error) &&
      error.errors.some((e) => e.extensions?.code === 'NOT_FOUND')
    ) {
      void navigate('/members', { replace: true })
    }
  }, [error, navigate])

  return {
    member: (data?.getMember as Member) || null,
    loading,
    error,
    refetch,
    memberId: id,
  }
}
