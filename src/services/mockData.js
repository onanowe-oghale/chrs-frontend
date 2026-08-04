const now = Date.now()
export const seedReports = [
  { id: 'RPT-1048', disease: 'Cholera', region: 'North West', severity: 'Critical', patientStatus: 'Admitted to Local Clinic', reporter: 'Amina Yusuf', createdAt: new Date(now - 25 * 60000).toISOString() },
  { id: 'RPT-1047', disease: 'Lassa Fever', region: 'South West', severity: 'Severe', patientStatus: 'At Home', reporter: 'Tunde Adeyemi', createdAt: new Date(now - 3 * 3600000).toISOString() },
  { id: 'RPT-1046', disease: 'Malaria', region: 'North Central', severity: 'Moderate', patientStatus: 'Recovered', reporter: 'Grace Okafor', createdAt: new Date(now - 8 * 3600000).toISOString() },
  { id: 'RPT-1045', disease: 'Measles', region: 'South East', severity: 'Mild', patientStatus: 'At Home', reporter: 'Ibrahim Musa', createdAt: new Date(now - 86400000).toISOString() },
]

export const seedAlerts = [
  { id: 'ALT-31', title: 'Cholera threshold exceeded', region: 'North West', level: 'Critical', cases: 12, createdAt: new Date(now - 35 * 60000).toISOString() },
  { id: 'ALT-30', title: 'Lassa Fever cluster detected', region: 'South West', level: 'High', cases: 5, createdAt: new Date(now - 6 * 3600000).toISOString() },
]
