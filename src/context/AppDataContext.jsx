import { createContext, useContext, useMemo, useState } from 'react'
import { initialEvents } from '../data/events'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)
  const [registrations, setRegistrations] = useState([])
  const [savedEvents, setSavedEvents] = useState([])

  function registerForEvent(eventId) {
    setRegistrations(current => current.includes(eventId) ? current : [...current, eventId])
  }
  function cancelRegistration(eventId) {
    setRegistrations(current => current.filter(id => id !== eventId))
  }
  function toggleSavedEvent(eventId) {
    setSavedEvents(current => current.includes(eventId) ? current.filter(id => id !== eventId) : [...current, eventId])
  }
  function addEvent(event) {
    setEvents(current => [{ ...event, id: String(Date.now()) }, ...current])
  }

  const value = useMemo(() => ({
    events, registrations, savedEvents, registerForEvent, cancelRegistration, toggleSavedEvent, addEvent,
  }), [events, registrations, savedEvents])

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const context = useContext(AppDataContext)
  if (!context) throw new Error('useAppData must be used within AppDataProvider')
  return context
}
