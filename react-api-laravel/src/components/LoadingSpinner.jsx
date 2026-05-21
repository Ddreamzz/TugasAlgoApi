import './LoadingSpinner.css'

export default function LoadingSpinner({ text = 'Memuat data...' }) {
  return (
    <div className="spinner-wrapper">
      <div className="spinner-ring">
        <div className="spinner-inner"></div>
      </div>
      <p className="spinner-text">{text}</p>
    </div>
  )
}
