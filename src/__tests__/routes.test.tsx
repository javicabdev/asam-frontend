import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { AppRoutes } from '../routes'
import * as useAuthModule from '@/hooks/useAuth'

vi.mock('@/hooks/useAuth')

vi.mock('@/layouts/MainLayout', async () => {
  const { Outlet } = await vi.importActual<typeof import('react-router')>('react-router')
  return { MainLayout: () => <Outlet /> }
})

// Each page is replaced by a marker so the test only exercises the route guards
vi.mock('@/pages/DashboardPage', () => ({ default: () => <div>dashboard page</div> }))
vi.mock('@/pages/MembersPage', () => ({ default: () => <div>members page</div> }))
vi.mock('@/pages/PaymentsPage', () => ({ default: () => <div>payments page</div> }))
vi.mock('@/pages/UsersPage', () => ({ default: () => <div>users page</div> }))
vi.mock('@/pages/CashFlowPage', () => ({ default: () => <div>cash flow page</div> }))
vi.mock('@/pages/ReportsPage', () => ({ default: () => <div>reports page</div> }))
vi.mock('@/pages/AnnualFeesPage', () => ({ default: () => <div>annual fees page</div> }))
vi.mock('@/pages/members/NewMemberPage', () => ({
  NewMemberPage: () => <div>new member page</div>,
}))
vi.mock('@/pages/members/EditMemberPage', () => ({
  EditMemberPage: () => <div>edit member page</div>,
}))
vi.mock('@/pages/members/MemberDetailsPage', () => ({
  MemberDetailsPage: () => <div>member details page</div>,
}))
vi.mock('@/pages/payments/InitialPaymentPage', () => ({
  InitialPaymentPage: () => <div>initial payment page</div>,
}))

const mockUseAuth = vi.mocked(useAuthModule.useAuth)

const signInAs = (role: 'admin' | 'user') => {
  mockUseAuth.mockReturnValue({
    isAuthenticated: true,
    isLoading: false,
    user: { id: '1', username: role, role, isActive: true, emailVerified: true },
  } as unknown as ReturnType<typeof useAuthModule.useAuth>)
}

const renderAt = (path: string) =>
  render(<AppRoutes />, { routerProps: { initialEntries: [path] } })

const ADMIN_ONLY_ROUTES = [
  ['/dashboard', 'dashboard page'],
  ['/users', 'users page'],
  ['/reports', 'reports page'],
  ['/cash-flow', 'cash flow page'],
  ['/annual-fees', 'annual fees page'],
  ['/members/new', 'new member page'],
  ['/members/42/edit', 'edit member page'],
  ['/payments/initial/42', 'initial payment page'],
] as const

describe('AppRoutes role guards', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('as a regular user', () => {
    beforeEach(() => signInAs('user'))

    it.each(ADMIN_ONLY_ROUTES)('sends %s back to the members list', async (path, marker) => {
      renderAt(path)

      expect(await screen.findByText('members page')).toBeInTheDocument()
      expect(screen.queryByText(marker)).not.toBeInTheDocument()
    })

    it.each([
      ['/members', 'members page'],
      ['/members/42', 'member details page'],
      ['/payments', 'payments page'],
    ] as const)('can open %s', async (path, marker) => {
      renderAt(path)

      expect(await screen.findByText(marker)).toBeInTheDocument()
    })
  })

  describe('as an admin', () => {
    beforeEach(() => signInAs('admin'))

    it.each(ADMIN_ONLY_ROUTES)('can open %s', async (path, marker) => {
      renderAt(path)

      expect(await screen.findByText(marker)).toBeInTheDocument()
    })
  })
})
