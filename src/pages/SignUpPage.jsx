import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormInput from '../components/Form/FormInput.jsx'
import FormSelect from '../components/Form/FormSelect.jsx'
import { REGIONS } from '../utils/constants.js'
import { authService } from '../services/authService.js'
import { useAuth } from '../hooks/useAuth.js'

export default function SignUpPage() {
  const [form, setForm] = useState({ fullName: '', chwId: '', phoneNumber: '', region: '', password: '' }); const [loading, setLoading] = useState(false); const { login } = useAuth(); const navigate = useNavigate()
  const update = ({ target: { name, value } }) => setForm((current) => ({ ...current, [name]: value }))
  const submit = async (event) => { event.preventDefault(); setLoading(true); const result = await authService.signup(form); login(result.user, result.token); navigate('/dashboard'); setLoading(false) }
  return <main className="auth-page"><section className="auth-card"><div className="brand"><span className="brand-mark">+</span><span>CHRS</span></div><h1>CHW registration</h1><p className="muted">Create your reporting account.</p><form onSubmit={submit}><FormInput label="Full name" name="fullName" value={form.fullName} onChange={update} required /><FormInput label="CHW ID" name="chwId" value={form.chwId} onChange={update} placeholder="CHW000001" pattern="CHW[0-9]{6}" required /><FormInput label="Phone number" name="phoneNumber" type="tel" value={form.phoneNumber} onChange={update} required /><FormSelect label="Region" name="region" value={form.region} onChange={update} options={REGIONS} required /><FormInput label="Password" name="password" type="password" minLength="8" value={form.password} onChange={update} required /><button className="btn btn-block" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button></form><p className="center muted">Already registered? <Link className="link" to="/login">Sign in</Link></p></section></main>
}
