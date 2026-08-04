import { useAlert } from '../../hooks/useAlert.js'
export default function AlertDisplay() {
  const { alerts, removeAlert } = useAlert()
  return <div className="alert-stack">{alerts.map((alert) => <button key={alert.id} className={`alert ${alert.type}`} onClick={() => removeAlert(alert.id)}>{alert.message}</button>)}</div>
}
