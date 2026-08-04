import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatsCard from '../components/Dashboard/StatsCard.jsx'
import ReportHistory from '../components/Reports/ReportHistory.jsx'
import { reportService } from '../services/reportService.js'
import { useAuth } from '../hooks/useAuth.js'

export default function CHWDashboardPage() {
  const [reports, setReports] = useState([]); const { user } = useAuth()
  useEffect(() => { reportService.getMyReports().then(setReports) }, [])
  return <div className="page"><div className="page-head"><div><h1>Hello, {user.fullName.split(' ')[0]}</h1><p className="muted">Here is your community reporting activity.</p></div><Link className="btn" to="/report">Submit health report</Link></div><section className="grid stats-grid"><StatsCard label="Reports submitted" value={reports.length} trend="Stored securely" /><StatsCard label="Critical cases" value={reports.filter((item) => item.severity === 'Critical').length} /><StatsCard label="Recovered" value={reports.filter((item) => item.patientStatus === 'Recovered').length} /><StatsCard label="Coverage" value={new Set(reports.map((item) => item.region)).size} trend="Regions reached" /></section><section className="card" style={{ marginTop: 18 }}><h2>Recent reports</h2><ReportHistory reports={reports.slice(0, 6)} /></section></div>
}
