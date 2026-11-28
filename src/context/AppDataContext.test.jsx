import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { AppDataProvider, useAppData } from './AppDataContext'

function TestConsumer() {
  const { events, registrations, registerForEvent, savedEvents, toggleSavedEvent } = useAppData()
  return <div><span>{events.length} events</span><span>{registrations.length} registrations</span><span>{savedEvents.length} saved</span><button onClick={() => registerForEvent('101')}>Register</button><button onClick={() => toggleSavedEvent('101')}>Save</button></div>
}

describe('AppDataContext', () => {
  it('shares event data and updates registration and saved state', () => {
    render(<AppDataProvider><TestConsumer/></AppDataProvider>)
    expect(screen.getByText('5 events')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Register' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('1 registrations')).toBeInTheDocument()
    expect(screen.getByText('1 saved')).toBeInTheDocument()
  })
})
