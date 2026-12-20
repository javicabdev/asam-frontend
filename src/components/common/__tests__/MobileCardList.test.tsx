import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MobileCardList, MobileSearchField, PhoneLink } from '../MobileCardList'

interface Row {
  id: string
  name: string
}

const buildRows = (count: number): Row[] =>
  Array.from({ length: count }, (_, index) => ({ id: String(index + 1), name: `Row ${index + 1}` }))

const baseProps = {
  getKey: (row: Row) => row.id,
  renderContent: (row: Row) => <span>{row.name}</span>,
  actionsLabel: 'Actions',
  loading: false,
  emptyText: 'Nothing here',
  formatDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
    `${from}-${to} of ${count}`,
}

describe('MobileCardList', () => {
  it('pages the rows itself when no server pagination is given', async () => {
    render(<MobileCardList {...baseProps} items={buildRows(30)} />)

    expect(screen.getByText('Row 25')).toBeInTheDocument()
    expect(screen.queryByText('Row 26')).not.toBeInTheDocument()
    expect(screen.getByText('1-25 of 30')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /next page/i }))

    expect(screen.getByText('Row 26')).toBeInTheDocument()
    expect(screen.queryByText('Row 1')).not.toBeInTheDocument()
  })

  it('delegates paging to the server when pagination is given', async () => {
    const onPageChange = vi.fn()
    render(
      <MobileCardList
        {...baseProps}
        items={buildRows(3)}
        pagination={{ count: 90, page: 2, pageSize: 25, onPageChange }}
      />
    )

    expect(screen.getByText('26-50 of 90')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /next page/i }))
    expect(onPageChange).toHaveBeenCalledWith(3)
  })

  it('opens the row on tap and shows the empty text without rows', async () => {
    const onItemClick = vi.fn()
    const rows = buildRows(1)
    const { rerender } = render(
      <MobileCardList {...baseProps} items={rows} onItemClick={onItemClick} />
    )

    await userEvent.click(screen.getByText('Row 1'))
    expect(onItemClick).toHaveBeenCalledWith(rows[0])

    rerender(<MobileCardList {...baseProps} items={[]} />)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })
})

describe('MobileSearchField', () => {
  it('reports what is typed', async () => {
    const onChange = vi.fn()
    render(<MobileSearchField placeholder="Search" onChange={onChange} />)

    await userEvent.type(screen.getByRole('textbox', { name: 'Search' }), 'ab')

    expect(onChange).toHaveBeenLastCalledWith('ab')
  })
})

describe('PhoneLink', () => {
  it('builds a tel link without spaces', () => {
    render(<PhoneLink phone="600 000 001" />)

    expect(screen.getByRole('link', { name: '600 000 001' })).toHaveAttribute(
      'href',
      'tel:600000001'
    )
  })
})
