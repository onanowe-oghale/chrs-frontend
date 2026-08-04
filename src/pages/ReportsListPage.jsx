import { useEffect, useMemo, useState } from 'react'
import ReportHistory from '../components/Reports/ReportHistory.jsx'
import { reportService } from '../services/reportService.js'
import { DISEASES, REGIONS, SEVERITY_LEVELS } from '../utils/constants.js'

export default function ReportsListPage() {
  const [reports, setReports] = useState([]); const [query, setQuery] = useState(''); const [disease, setDisease] = useState(''); const [region, setRegion] = useState(''); const [severity, setSeverity] = useState('')
  useEffect(() => { reportService.getReports().then(setReports) }, [])
  const filtered = useMemo(() => reports.filter((item) => (!query || `${item.id} ${item.reporter}`.toLowerCase().includes(query.toLowerCase())) && (!disease || item.disease === disease) && (!region || item.region === region) && (!severity || item.severity === severity)), [reports, query, disease, region, severity])
  return <div className="page"><div className="page-head"><div><h1>Health reports</h1><p className="muted">Search and filter submissions from the field.</p></div></div><section className="card"><div className="filters"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search report or reporter" /><select value={disease} onChange={(e) => setDisease(e.target.value)}><option value="">All diseases</option>{DISEASES.map((item) => <option key={item}>{item}</option>)}</select><select value={region} onChange={(e) => setRegion(e.target.value)}><option value="">All regions</option>{REGIONS.map((item) => <option key={item}>{item}</option>)}</select><select value={severity} onChange={(e) => setSeverity(e.target.value)}><option value="">All severities</option>{SEVERITY_LEVELS.map((item) => <option key={item}>{item}</option>)}</select></div><ReportHistory reports={filtered} /></section></div>
}
