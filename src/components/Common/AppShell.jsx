import Navbar from './Navbar.jsx'
export default function AppShell({ children }) { return <div className="app-shell"><Navbar /><main>{children}</main></div> }
