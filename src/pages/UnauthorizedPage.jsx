import { Link } from 'react-router-dom'
export default function UnauthorizedPage() { return <main className="auth-page"><section className="auth-card center"><h1>Access restricted</h1><p className="muted">Your account does not have permission to open this page.</p><Link className="link" to="/">Return home</Link></section></main> }
