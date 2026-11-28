import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HeartHandshake, Menu, X } from 'lucide-react'

const links = [
  ['Home', '/'], ['Browse Events', '/events'], ['Volunteer Dashboard', '/dashboard'], ['Organization', '/organization'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-icon"><HeartHandshake size={23} /></span>
          <span>Volunteer<span className="brand-accent">Connect</span></span>
        </Link>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(v => !v)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link className="nav-cta" to="/organization/events/new" onClick={() => setOpen(false)}>Post an opportunity</Link>
        </nav>
      </div>
    </header>
  )
}
