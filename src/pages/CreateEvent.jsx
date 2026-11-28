import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, LoaderCircle } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'
import { geocodeAddress } from '../services/geocoding'

const blank = { title: '', organization: '', description: '', date: '', time: '', location: '', category: 'Community', spots: '10', whatToBring: '' }
export default function CreateEvent() {
  const [form, setForm] = useState(blank)
  const [locationResult, setLocationResult] = useState(null)
  const [locationError, setLocationError] = useState('')
  const [lookingUp, setLookingUp] = useState(false)
  const [error, setError] = useState('')
  const { addEvent } = useAppData()
  const navigate = useNavigate()
  function update(e) { setForm(current => ({ ...current, [e.target.name]: e.target.value })) }
  async function findLocation() {
    setLookingUp(true); setLocationError(''); setLocationResult(null)
    try { setLocationResult(await geocodeAddress(form.location)) }
    catch (err) { setLocationError(err.message) }
    finally { setLookingUp(false) }
  }
  function submit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.organization.trim() || !form.description.trim() || !form.date || !form.location.trim()) { setError('Please complete all required fields.'); return }
    if (form.date < new Date().toISOString().slice(0, 10)) { setError('Choose today or a future date.'); return }
    addEvent({ ...form, spots: Number(form.spots) || 1 })
    navigate('/organization')
  }
  return <main className="container page-main form-page"><Link className="back-link" to="/organization"><ArrowLeft size={16}/> Organization dashboard</Link><div className="page-heading"><span className="eyebrow">SPREAD THE WORD</span><h1>Create an opportunity</h1><p>Tell your community how they can get involved.</p></div><form className="event-form" onSubmit={submit}><div className="form-grid"><label className="form-field full-field">Event title *<input name="title" value={form.title} onChange={update} placeholder="e.g. Community garden cleanup" required/></label><label className="form-field">Organization name *<input name="organization" value={form.organization} onChange={update} placeholder="Your organization" required/></label><label className="form-field">Category<select name="category" value={form.category} onChange={update}>{['Community', 'Environment', 'Food Security', 'Education', 'Animals', 'Health', 'Other'].map(x => <option key={x}>{x}</option>)}</select></label><label className="form-field">Date *<input type="date" name="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={update} required/></label><label className="form-field">Time<input name="time" value={form.time} onChange={update} placeholder="e.g. 9:00 AM – 12:00 PM"/></label><label className="form-field full-field">Address or location *<div className="location-input"><input name="location" value={form.location} onChange={e => { update(e); setLocationResult(null) }} placeholder="Street address, city, or place name" required/><button type="button" className="button button-outline" onClick={findLocation} disabled={lookingUp || !form.location.trim()}>{lookingUp ? <LoaderCircle className="spin" size={16}/> : <MapPin size={16}/>} Find location</button></div>{locationResult && <span className="success-message">Location found: {locationResult.displayName} ({locationResult.latitude.toFixed(4)}, {locationResult.longitude.toFixed(4)})</span>}{locationError && <span className="error-message">{locationError}</span>}<small>Uses OpenStreetMap Nominatim. Search only after entering an address; please use it sparingly.</small></label><label className="form-field full-field">Description *<textarea name="description" value={form.description} onChange={update} rows="5" placeholder="What will volunteers do? Who will benefit?" required/></label><label className="form-field">Volunteer capacity<input type="number" name="spots" min="1" max="500" value={form.spots} onChange={update}/></label><label className="form-field">What to bring<input name="whatToBring" value={form.whatToBring} onChange={update} placeholder="Optional details"/></label></div>{error && <p className="error-message" role="alert">{error}</p>}<div className="form-actions"><Link className="button button-outline" to="/organization">Cancel</Link><button className="button button-primary" type="submit">Publish opportunity</button></div><p className="demo-note">MVP demo: events are stored in shared app state and will reset when the page is refreshed.</p></form></main>
}
