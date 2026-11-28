import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'
import EventCard from '../components/EventCard'

export default function Events() {
  const { events } = useAppData()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All categories')
  const categories = ['All categories', ...new Set(events.map(event => event.category))]
  const filtered = useMemo(() => events.filter(event => {
    const term = search.toLowerCase()
    const matchesText = [event.title, event.organization, event.location, event.description].some(value => value.toLowerCase().includes(term))
    return matchesText && (category === 'All categories' || event.category === category)
  }), [events, search, category])
  return <main className="container page-main"><div className="page-heading"><span className="eyebrow">FIND YOUR NEXT YES</span><h1>Volunteer opportunities</h1><p>Discover meaningful ways to support the people and places around you.</p></div>
    <section className="filters-panel" aria-label="Search and filter events"><label className="search-field"><Search size={19}/><input aria-label="Search opportunities" placeholder="Search by keyword, organization, or location" value={search} onChange={e => setSearch(e.target.value)}/></label><label className="select-field"><SlidersHorizontal size={17}/><select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select></label></section>
    <div className="results-line"><strong>{filtered.length} {filtered.length === 1 ? 'opportunity' : 'opportunities'}</strong><span>Find something good to do.</span></div>
    {filtered.length ? <div className="event-grid">{filtered.map(event => <EventCard key={event.id} event={event}/>)}</div> : <div className="empty-state"><h2>No opportunities found</h2><p>Try another search or choose a different category.</p><button className="button button-outline" onClick={() => { setSearch(''); setCategory('All categories') }}>Clear filters</button></div>}
  </main>
}
