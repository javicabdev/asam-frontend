import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RowActions } from '../RowActions'
import type { RowAction } from '../RowActions'

const buildActions = (onView = vi.fn(), onEdit = vi.fn()): RowAction[] => [
  { key: 'view', label: 'View', icon: <span>v</span>, onClick: onView },
  { key: 'edit', label: 'Edit', icon: <span>e</span>, onClick: onEdit, disabled: true },
]

describe('RowActions', () => {
  it('renders one button per action when not collapsed', async () => {
    const onView = vi.fn()
    render(<RowActions actions={buildActions(onView)} collapsed={false} menuLabel="Actions" />)

    await userEvent.click(screen.getByRole('button', { name: 'View' }))

    expect(onView).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Edit' })).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Actions' })).not.toBeInTheDocument()
  })

  it('groups the actions in a menu when collapsed', async () => {
    const onView = vi.fn()
    render(<RowActions actions={buildActions(onView)} collapsed menuLabel="Actions" />)

    expect(screen.queryByRole('button', { name: 'View' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }))
    expect(screen.getByRole('menuitem', { name: /Edit/ })).toHaveAttribute('aria-disabled', 'true')

    await userEvent.click(screen.getByRole('menuitem', { name: /View/ }))
    expect(onView).toHaveBeenCalledTimes(1)
  })

  it('does not trigger the click of the row that contains it', async () => {
    const onRowClick = vi.fn()
    render(
      <div onClick={onRowClick}>
        <RowActions actions={buildActions()} collapsed menuLabel="Actions" />
      </div>
    )

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }))
    await userEvent.click(screen.getByRole('menuitem', { name: /View/ }))

    expect(onRowClick).not.toHaveBeenCalled()
  })
})
