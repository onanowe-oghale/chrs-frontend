import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatsCard from '../components/Dashboard/StatsCard.jsx'
import ReportHistory from '../components/Reports/ReportHistory.jsx'
import { reportService } from '../services/reportService.js'
import { seedAlerts } from '../services/mockData.js'

export default function AdminDashboardPage() {
  const [reports, setReports] = useState([]); useEffect(() => { reportService.getReports().then(setReports) }, [])
  return <div className="page"><div className="page-head"><div><h1>Public health overview</h1><p className="muted">Live operational summary of submitted field reports.</p></div><Link className="btn btn-secondary" to="/admin/reports">Review all reports</Link></div><section className="grid stats-grid"><StatsCard label="Total reports" value={reports.length} trend="Across all regions" /><StatsCard label="Active alerts" value={seedAlerts.length} /><StatsCard label="Critical reports" value={reports.filter((item) => item.severity === 'Critical').length} /><StatsCard label="Diseases tracked" value={new Set(reports.map((item) => item.disease)).size} /></section><section className="grid two-col" style={{ marginTop: 18 }}><div className="card"><h2>Latest field reports</h2><ReportHistory reports={reports.slice(0, 5)} /></div><div className="card"><h2>Priority alerts</h2>{seedAlerts.map((alert) => <div key={alert.id} style={{ borderBottom: '1px solid #e2e8f0', padding: '13px 0' }}><span className={`badge ${alert.level.toLowerCase()}`}>{alert.level}</span><h3>{alert.title}</h3><p className="muted">{alert.region} · {alert.cases} reported cases</p></div>)}</div></section></div>
}
