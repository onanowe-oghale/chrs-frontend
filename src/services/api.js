import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000 })
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('chrs_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
export default api
