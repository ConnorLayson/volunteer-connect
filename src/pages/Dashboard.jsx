import { Link } from 'react-router-dom'
import { CalendarDays, Heart, MapPin, ArrowRight } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'

function DashboardList({ title, icon: Icon, events, emptyText, actionLabel }) {
  return <section className="dashboard-section"><div className="dashboard-section-title"><h2><Icon size={20}/>{title}</h2><span>{events.length}</span></div>{events.length ? <div className="dashboard-list">{events.map(event => <article className="dashboard-event" key={event.id}><div><strong>{event.title}</strong><p><CalendarDays size={14}/>{new Date(`${event.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}<MapPin size={14}/>{event.location}</p></div><Link to={`/events/${event.id}`}>{actionLabel} <ArrowRight size={15}/></Link></article>)}</div> : <p className="muted-empty">{emptyText}</p>}</section>
}
export default function Dashboard() {
  const { events, registrations, savedEvents } = useAppData()
  const registeredEvents = events.filter(event => registrations.includes(event.id))
  const saved = events.filter(event => savedEvents.includes(event.id))
  return <main className="container page-main"><div className="page-heading"><span className="eyebrow">YOUR GOOD WORK</span><h1>Volunteer dashboard</h1><p>Your opportunities, all in one place.</p></div><div className="welcome-panel"><div><span className="eyebrow">WELCOME BACK</span><h2>Your next good thing is waiting.</h2><p>Keep exploring and find a way to get involved.</p></div><Link className="button button-light" to="/events">Find opportunities <ArrowRight size={16}/></Link></div><div className="summary-grid"><div className="summary-card"><CalendarDays/><strong>{registeredEvents.length}</strong><span>Registered events</span></div><div className="summary-card"><Heart/><strong>{saved.length}</strong><span>Saved opportunities</span></div></div><DashboardList title="My upcoming events" icon={CalendarDays} events={registeredEvents} emptyText="You haven't registered for an event yet. Browse opportunities to get started." actionLabel="View details"/><DashboardList title="Saved opportunities" icon={Heart} events={saved} emptyText="Save an opportunity to keep it handy here." actionLabel="View details"/></main>
}
