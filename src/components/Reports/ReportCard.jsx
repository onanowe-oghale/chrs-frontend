import { formatDate } from '../../utils/formatters.js'
export default function ReportCard({ report }) { return <tr><td><strong>{report.id}</strong></td><td>{report.disease}</td><td>{report.region}</td><td><span className={`badge ${report.severity.toLowerCase()}`}>{report.severity}</span></td><td>{report.patientStatus}</td><td>{formatDate(report.createdAt)}</td></tr> }
