import { createContext, useCallback, useMemo, useState } from 'react'

export const AlertContext = createContext(null)

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([])
  const removeAlert = useCallback((id) => setAlerts((items) => items.filter((item) => item.id !== id)), [])
  const showAlert = useCallback((message, type = 'info', duration = 3500) => {
    const id = crypto.randomUUID()
    setAlerts((items) => [...items, { id, message, type }])
    if (duration) window.setTimeout(() => removeAlert(id), duration)
  }, [removeAlert])
  const value = useMemo(() => ({ alerts, showAlert, removeAlert }), [alerts, showAlert, removeAlert])
  return <AlertContext.Provider value={value}>{children}</AlertContext.Provider>
}
