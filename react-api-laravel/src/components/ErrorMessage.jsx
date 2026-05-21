import './ErrorMessage.css'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box animate-in">
      <div className="error-icon">✕</div>
      <div className="error-body">
        <p className="error-title">Gagal memuat data</p>
        <p className="error-desc">{message}</p>
      </div>
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Coba Lagi
        </button>
      )}
    </div>
  )
}
