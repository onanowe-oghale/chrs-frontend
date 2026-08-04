import { useState } from 'react'
import FormInput from '../Form/FormInput.jsx'
import FormSelect from '../Form/FormSelect.jsx'
import FormCheckbox from '../Form/FormCheckbox.jsx'
import { DISEASES, PATIENT_STATUS, REGIONS, SEVERITY_LEVELS, SYMPTOMS } from '../../utils/constants.js'

const initial = { disease: '', region: '', severity: '', patientStatus: '', patientAge: '', patientSex: '', symptoms: [], notes: '' }
export default function HealthReportForm({ coordinates, onSubmit, isSubmitting }) {
  const [form, setForm] = useState(initial)
  const update = ({ target: { name, value } }) => setForm((current) => ({ ...current, [name]: value }))
  const toggleSymptom = (symptom) => setForm((current) => ({ ...current, symptoms: current.symptoms.includes(symptom) ? current.symptoms.filter((item) => item !== symptom) : [...current.symptoms, symptom] }))
  const submit = async (event) => { event.preventDefault(); await onSubmit({ ...form, coordinates }); setForm(initial) }
  return <form className="card" onSubmit={submit}>
    <div className="grid two-col"><div><FormSelect label="Disease" name="disease" value={form.disease} onChange={update} options={DISEASES} required /><FormSelect label="Region" name="region" value={form.region} onChange={update} options={REGIONS} required /><FormSelect label="Severity" name="severity" value={form.severity} onChange={update} options={SEVERITY_LEVELS} required /><FormSelect label="Patient status" name="patientStatus" value={form.patientStatus} onChange={update} options={PATIENT_STATUS} required /></div><div><FormInput label="Patient age" name="patientAge" type="number" min="0" max="130" value={form.patientAge} onChange={update} required /><FormSelect label="Patient sex" name="patientSex" value={form.patientSex} onChange={update} options={['Female', 'Male', 'Other', 'Not disclosed']} required /><FormCheckbox label="Observed symptoms" items={SYMPTOMS} selectedItems={form.symptoms} onChange={toggleSymptom} /></div></div>
    <div className="field"><label htmlFor="notes">Clinical notes</label><textarea id="notes" name="notes" rows="4" value={form.notes} onChange={update} placeholder="Add relevant observations without patient-identifying information." /></div>
    <div className="location">{coordinates ? `Location captured: ${coordinates.latitude.toFixed(5)}, ${coordinates.longitude.toFixed(5)}` : 'Location was not captured. You can still submit the report.'}</div>
    <div className="form-actions"><button className="btn" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit report'}</button></div>
  </form>
}
