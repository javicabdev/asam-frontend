import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MembersMobileList } from '../MembersMobileList'
import { MemberStatus, MembershipType } from '../../types'
import type { Member } from '../../types'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

const member = {
  miembro_id: '1',
  numero_socio: 'A00001',
  nombre: 'Test',
  apellidos: 'Member',
  tipo_membresia: MembershipType.INDIVIDUAL,
  estado: MemberStatus.ACTIVE,
  telefonos: [{ numero_telefono: '600 000 001' }],
} as Member

const renderList = (overrides: Partial<Parameters<typeof MembersMobileList>[0]> = {}) => {
  const props = {
    members: [member],
    totalCount: 1,
    loading: false,
    page: 1,
    pageSize: 25,
    isAdmin: true,
    isOnline: true,
    isExporting: false,
    onPageChange: vi.fn(),
    onSearchChange: vi.fn(),
    onRowClick: vi.fn(),
    onEditClick: vi.fn(),
    onDeactivateClick: vi.fn(),
    onExportAll: vi.fn(),
    onExportExcel: vi.fn(),
    onAddMember: vi.fn(),
    ...overrides,
  }
  render(<MembersMobileList {...props} />)
  return props
}

describe('MembersMobileList', () => {
  it('shows name, number and a callable phone, and opens the member on tap', async () => {
    const props = renderList()

    expect(screen.getByText('Test Member')).toBeInTheDocument()
    expect(screen.getByText(/A00001/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '600 000 001' })).toHaveAttribute(
      'href',
      'tel:600000001'
    )

    await userEvent.click(screen.getByText('Test Member'))
    expect(props.onRowClick).toHaveBeenCalledWith(member)
  })

  it('does not open the member when the phone number is tapped', async () => {
    const props = renderList()

    await userEvent.click(screen.getByRole('link', { name: '600 000 001' }))

    expect(props.onRowClick).not.toHaveBeenCalled()
  })

  it('offers edit from the row menu without opening the member', async () => {
    const props = renderList()

    await userEvent.click(screen.getByRole('button', { name: 'list.columns.actions' }))
    await userEvent.click(screen.getByRole('menuitem', { name: /list.actions.edit/ }))

    expect(props.onEditClick).toHaveBeenCalledWith(member)
    expect(props.onRowClick).not.toHaveBeenCalled()
  })

  it('hides admin actions and the add button for non admins', async () => {
    renderList({ isAdmin: false })

    expect(screen.queryByRole('button', { name: 'newMember' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'list.columns.actions' }))
    expect(screen.queryByRole('menuitem', { name: /list.actions.edit/ })).not.toBeInTheDocument()
  })

  it('reports the search term and shows the empty state', async () => {
    const props = renderList({ members: [], totalCount: 0 })

    await userEvent.type(screen.getByRole('textbox', { name: 'table.toolbar.search' }), 'ab')

    expect(props.onSearchChange).toHaveBeenLastCalledWith('ab')
    expect(screen.getByText('list.empty')).toBeInTheDocument()
  })

  it('offers the Excel export from the export menu', async () => {
    const props = renderList()

    await userEvent.click(screen.getByRole('button', { name: 'table.export' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'table.exportExcel' }))

    expect(props.onExportExcel).toHaveBeenCalledTimes(1)
    expect(props.onExportAll).not.toHaveBeenCalled()
  })
})
