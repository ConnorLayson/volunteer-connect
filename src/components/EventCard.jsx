import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Users } from 'lucide-react'

export default function EventCard({ event }) {
  return <article className="event-card">
    <div className="event-card-top"><span className="category-pill">{event.category}</span><span className="spots"><Users size={14} /> {event.spots} spots</span></div>
    <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
    <p className="organization-name">Hosted by {event.organization}</p>
    <p className="event-meta"><CalendarDays size={16} /> {new Date(`${event.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
    <p className="event-meta"><MapPin size={16} /> {event.location}</p>
    <p className="card-description">{event.description}</p>
    <Link className="text-link" to={`/events/${event.id}`}>View opportunity <span aria-hidden="true">→</span></Link>
  </article>
}
