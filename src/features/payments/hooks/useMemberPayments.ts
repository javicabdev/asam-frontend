import { useQuery } from '@apollo/client/react'
import { useEffect } from 'react'
import {
  GetMemberPaymentsDocument,
  GetFamilyByOriginMemberDocument,
  GetFamilyPaymentsDocument,
} from '@/graphql/generated/operations'

export interface MemberPayment {
  id: string
  member: {
    miembro_id: string
    numero_socio: string
    nombre: string
    apellidos: string
    tipo_membresia: string
  }
  amount: number
  payment_date: string | null  // Can be null or invalid for pending payments
  status: string
  payment_method: string | null  // Can be null for pending payments
  notes?: string | null
  membership_fee?: {
    id: string
    year: number
  } | null
}

interface UseMemberPaymentsResult {
  payments: MemberPayment[]
  loading: boolean
  error: Error | null
  totalPaid: number
  refetch: () => Promise<unknown>
}

const POLL_INTERVAL_MS = 1000
const MAX_POLLING_MS = 30_000

/**
 * Hook to fetch and manage payment history for both individual and family members
 * Automatically detects membership type and uses the appropriate query
 *
 * `waitForFirstPayment` polls until the first payment shows up (the backend creates
 * the initial payment asynchronously after a member is created), for at most
 * MAX_POLLING_MS. Leave it off for plain history views: a member without payments
 * would otherwise be polled every second for as long as the screen stays open.
 */
export function useMemberPayments(
  memberId: string,
  membershipType: 'INDIVIDUAL' | 'FAMILY',
  skip: boolean = false,
  waitForFirstPayment: boolean = false
): UseMemberPaymentsResult {
  const pollInterval = waitForFirstPayment ? POLL_INTERVAL_MS : 0

  // For INDIVIDUAL members: fetch payments directly
  const {
    data: individualData,
    loading: individualLoading,
    error: individualError,
    refetch: refetchIndividual,
    stopPolling: stopIndividualPolling,
  } = useQuery(GetMemberPaymentsDocument, {
    variables: { memberId },
    skip: skip || !memberId || membershipType !== 'INDIVIDUAL',
    fetchPolicy: 'network-only', // Always fetch fresh data to avoid cache issues
    pollInterval,
  })

  // For FAMILY members: first get the family ID
  const {
    data: familyData,
    loading: familyLoading,
    error: familyError,
  } = useQuery(GetFamilyByOriginMemberDocument, {
    variables: { memberId },
    skip: skip || !memberId || membershipType !== 'FAMILY',
    fetchPolicy: 'network-only', // Always fetch fresh data to avoid cache issues
  })

  const familyId = familyData?.getFamilyByOriginMember?.id

  // Then fetch family payments
  const {
    data: familyPaymentsData,
    loading: familyPaymentsLoading,
    error: familyPaymentsError,
    refetch: refetchFamily,
    stopPolling: stopFamilyPolling,
  } = useQuery(GetFamilyPaymentsDocument, {
    variables: { familyId: familyId || '' },
    skip: skip || !familyId || membershipType !== 'FAMILY',
    fetchPolicy: 'network-only', // Always fetch fresh data to avoid cache issues
    pollInterval,
  })

  // Determine which data to use based on membership type
  const payments: MemberPayment[] =
    membershipType === 'INDIVIDUAL'
      ? individualData?.getMemberPayments || []
      : familyPaymentsData?.getFamilyPayments || []

  // Stop polling once the first payment arrives, or after MAX_POLLING_MS without one
  const hasPayments = payments.length > 0
  useEffect(() => {
    if (!waitForFirstPayment) return

    const stopPolling = () => {
      stopIndividualPolling()
      stopFamilyPolling()
    }

    if (hasPayments) {
      stopPolling()
      return
    }

    const timer = setTimeout(stopPolling, MAX_POLLING_MS)
    return () => clearTimeout(timer)
  }, [waitForFirstPayment, hasPayments, stopIndividualPolling, stopFamilyPolling])

  const loading =
    membershipType === 'INDIVIDUAL'
      ? individualLoading
      : familyLoading || familyPaymentsLoading

  const error =
    membershipType === 'INDIVIDUAL'
      ? individualError
      : familyError || familyPaymentsError

  const refetch = membershipType === 'INDIVIDUAL' ? refetchIndividual : refetchFamily

  // Calculate total paid (only confirmed payments)
  const totalPaid = payments
    .filter((payment) => payment.status.toUpperCase() === 'PAID')
    .reduce((sum, payment) => sum + payment.amount, 0)

  return {
    payments,
    loading,
    error: error || null,
    totalPaid,
    refetch,
  }
}
