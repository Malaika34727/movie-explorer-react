import { AlertCircle, RotateCcw } from 'lucide-react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-message error-message" role="alert">
      <AlertCircle size={24} />
      <p>{message || 'Something went wrong while loading movies.'}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}><RotateCcw size={16} /> Retry</button>
      )}
    </div>
  )
}
