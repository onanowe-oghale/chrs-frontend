import { Link } from 'react-router-dom'
export default function NotFoundPage() { return <main className="auth-page"><section className="auth-card center"><h1>Page not found</h1><p className="muted">The requested CHRS page does not exist.</p><Link className="link" to="/">Return home</Link></section></main> }
