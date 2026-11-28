import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer"><div className="footer-inner"><div><strong>Volunteer Connect</strong><p>Small acts. Stronger communities.</p></div><div className="footer-links"><Link to="/events">Find opportunities</Link><Link to="/organization/events/new">Post an event</Link></div><small>© {new Date().getFullYear()} Volunteer Connect · Built to bring neighbors together.</small></div></footer>
}
