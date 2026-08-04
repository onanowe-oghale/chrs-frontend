import { useEffect, useState } from 'react'
import HealthReportForm from '../components/Reports/HealthReportForm.jsx'
import { useGeolocation } from '../hooks/useGeolocation.js'
import { useAlert } from '../hooks/useAlert.js'
import { useAuth } from '../hooks/useAuth.js'
import { reportService } from '../services/reportService.js'

export default function ReportSubmissionPage() {
  const { coordinates, error, getLocation } = useGeolocation(); const { showAlert } = useAlert(); const { user } = useAuth(); const [submitting, setSubmitting] = useState(false)
  useEffect(() => { getLocation() }, [getLocation])
  const submit = async (data) => { setSubmitting(true); try { const result = await reportService.submitReport({ ...data, reporter: user.fullName }); showAlert(result.alertTriggered ? 'Report submitted. The severity threshold triggered an alert.' : 'Report submitted successfully.', result.alertTriggered ? 'warning' : 'success') } catch (reason) { showAlert(reason.message, 'error') } finally { setSubmitting(false) } }
  return <div className="page"><div className="page-head"><div><h1>Submit health report</h1><p className="muted">Do not include names or other direct patient identifiers.</p></div></div>{error && <div className="alert warning" style={{ marginBottom: 18 }}>Location unavailable: {error}</div>}<HealthReportForm coordinates={coordinates} onSubmit={submit} isSubmitting={submitting} /></div>
}
