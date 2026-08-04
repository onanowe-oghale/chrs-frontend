import api from './api.js'

const useMock = import.meta.env.VITE_USE_MOCK_API !== 'false'
const wait = () => new Promise((resolve) => setTimeout(resolve, 450))

export const authService = {
  async login(phoneNumber, password) {
    if (!useMock) return (await api.post('/auth/login', { phoneNumber, password })).data
    await wait()
    if (!phoneNumber || !password) throw new Error('Phone number and password are required.')
    const admin = phoneNumber.replace(/\s/g, '').endsWith('0000')
    return { token: `demo-${Date.now()}`, user: { id: admin ? 'ADMIN-01' : 'CHW-000001', fullName: admin ? 'System Administrator' : 'Demo Health Worker', phoneNumber, role: admin ? 'admin' : 'chw' } }
  },
  async signup(data) {
    if (!useMock) return (await api.post('/auth/signup', data)).data
    await wait()
    return { token: `demo-${Date.now()}`, user: { ...data, id: data.chwId, role: 'chw' } }
  },
}
