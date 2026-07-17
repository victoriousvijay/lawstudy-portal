import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterChips } from './FilterChips'

const options = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available' },
  { value: 'coming-soon', label: 'Coming Soon' },
]

describe('FilterChips', () => {
  it('marks the active option as pressed', () => {
    render(
      <FilterChips label="Availability" options={options} value="available" onChange={vi.fn()} />,
    )

    expect(screen.getByRole('button', { name: 'Available' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onChange with the clicked option value', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<FilterChips label="Availability" options={options} value="all" onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Coming Soon' }))

    expect(onChange).toHaveBeenCalledWith('coming-soon')
  })
})
