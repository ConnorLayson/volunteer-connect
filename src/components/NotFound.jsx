import { Link } from 'react-router-dom'
export default function NotFound() { return <main className="container empty-state"><span className="eyebrow">404 · Page not found</span><h1>Looks like this path is closed.</h1><p>The page you're looking for doesn't exist. Let's find another way to make a difference.</p><Link className="button button-primary" to="/">Return home</Link></main> }
