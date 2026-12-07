import { DatePicker } from '@mui/x-date-pickers'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/test-utils'

describe('date picker adapter', () => {
  it('formats dates with the date-fns v2 adapter and Spanish locale', () => {
    render(<DatePicker label="Fecha" value={new Date(2026, 11, 7)} onChange={() => {}} />)

    expect(screen.getByRole('group', { name: 'Fecha' }).textContent).toContain('07/12/2026')
  })
})
