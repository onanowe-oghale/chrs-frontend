import api from './api.js'
import { seedReports } from './mockData.js'

const useMock = import.meta.env.VITE_USE_MOCK_API !== 'false'
const key = 'chrs_reports'
const read = () => JSON.parse(localStorage.getItem(key) || 'null') || seedReports
const write = (items) => localStorage.setItem(key, JSON.stringify(items))

export const reportService = {
  async getReports() { return useMock ? read() : (await api.get('/reports')).data },
  async getMyReports() { return useMock ? read() : (await api.get('/reports/my-reports')).data },
  async submitReport(data) {
    if (!useMock) return (await api.post('/reports/submit', data)).data
    const report = { ...data, id: `RPT-${Math.floor(1000 + Math.random() * 9000)}`, createdAt: new Date().toISOString(), reporter: data.reporter || 'Current CHW' }
    write([report, ...read()])
    return { report, alertTriggered: ['Severe', 'Critical'].includes(data.severity) }
  },
}
