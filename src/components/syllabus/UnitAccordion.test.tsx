import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { UnitAccordion } from './UnitAccordion'
import type { LawUnit } from '../../types'

const unit: LawUnit = {
  id: 'test-unit-1',
  subjectId: 'test-subject',
  number: 1,
  title: 'Introduction',
  materialStatus: 'available',
  topics: ['Topic one', 'Topic two'],
}

describe('UnitAccordion', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('is collapsed by default and expands on click', async () => {
    const user = userEvent.setup()
    render(<UnitAccordion unit={unit} />)

    const trigger = screen.getByRole('button', { name: /Unit 1.*Introduction/ })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Topic one')).toBeInTheDocument()
  })

  it('toggles topic completion and persists it', async () => {
    const user = userEvent.setup()
    render(<UnitAccordion unit={unit} defaultOpen />)

    const checkbox = screen.getByRole('checkbox', { name: 'Topic one' })
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)
    expect(checkbox).toBeChecked()

    const stored = JSON.parse(window.localStorage.getItem('lawstudy:v1:progress') ?? '{}')
    expect(stored.completedTopicIds).toContain('test-unit-1-topic-1')
  })

  it('marks the whole unit complete', async () => {
    const user = userEvent.setup()
    render(<UnitAccordion unit={unit} defaultOpen />)

    const markComplete = within(screen.getByText('Mark unit complete').closest('label')!).getByRole(
      'checkbox',
    )
    await user.click(markComplete)

    const stored = JSON.parse(window.localStorage.getItem('lawstudy:v1:progress') ?? '{}')
    expect(stored.completedUnitIds).toContain('test-unit-1')
  })
})
