import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import EventCard from './EventCard'

const event = { id: '1', title: 'Park Cleanup', organization: 'Green Group', date: '2026-12-05', location: 'Charleston, SC', category: 'Environment', spots: 5, description: 'Help clean a local park.' }

describe('EventCard', () => {
  it('renders event information and a details link', () => {
    render(<MemoryRouter><EventCard event={event}/></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Park Cleanup' })).toBeInTheDocument()
    expect(screen.getByText('Green Group', { exact: false })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view opportunity/i })).toHaveAttribute('href', '/events/1')
  })
})
