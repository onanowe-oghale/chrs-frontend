import ReportCard from './ReportCard.jsx'
export default function ReportHistory({ reports }) {
  if (!reports.length) return <div className="empty">No reports match the current filters.</div>
  return <div className="table-wrap"><table className="table"><thead><tr><th>Report</th><th>Disease</th><th>Region</th><th>Severity</th><th>Status</th><th>Submitted</th></tr></thead><tbody>{reports.map((report) => <ReportCard key={report.id} report={report} />)}</tbody></table></div>
}
