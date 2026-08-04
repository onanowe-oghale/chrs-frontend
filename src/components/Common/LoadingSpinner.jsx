export default function LoadingSpinner({ text = 'Loading...' }) {
  return <div className="empty"><div className="spinner" /><p>{text}</p></div>
}
