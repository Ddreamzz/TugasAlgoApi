import { useState } from 'react'
import api from '../api/axiosInstance'
import './AddUserForm.css'

const initialForm = { name: '', email: '', phone: '' }

export default function AddUserForm({ onSuccess }) {
  const [formData, setFormData]       = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage]         = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleReset = () => {
    setFormData(initialForm)
    setMessage(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    try {
      // POST /api/users → Laravel → MySQL
      const response = await api.post('/users', {
        name:  formData.name,
        email: formData.email,
        phone: formData.phone,
      })

      setMessage({
        type: 'success',
        text: 'Data berhasil disimpan ke database!',
        data: response.data,
      })
      setFormData(initialForm)
      if (onSuccess) onSuccess(response.data)

    } catch (error) {
      // Tangkap error validasi Laravel (422)
      const errMsg =
        error.response?.data?.message ||
        error.message ||
        'Terjadi kesalahan saat mengirim data.'
      setMessage({ type: 'error', text: errMsg })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="form-card animate-in">
      <div className="form-card-header">
        <div className="form-icon">+</div>
        <div>
          <h2 className="form-title">Tambah Pengguna Baru</h2>
          <p className="form-subtitle">POST ke Laravel API → disimpan ke MySQL</p>
        </div>
      </div>

      {message && (
        <div className={`form-message form-message--${message.type} animate-in`}>
          <span className="msg-icon">{message.type === 'success' ? '✓' : '✕'}</span>
          <div className="msg-body">
            <p className="msg-text">{message.text}</p>
            {message.type === 'success' && message.data && (
              <div className="msg-response">
                <p className="msg-response-label">Data tersimpan di database:</p>
                <pre className="msg-response-code">
                  {JSON.stringify(message.data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Nama Lengkap <span className="required">*</span>
          </label>
          <input
            id="name" type="text" name="name"
            placeholder="cth. Budi Santoso"
            value={formData.name} onChange={handleChange}
            required className="form-input" disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email <span className="required">*</span>
          </label>
          <input
            id="email" type="email" name="email"
            placeholder="cth. budi@email.com"
            value={formData.email} onChange={handleChange}
            required className="form-input" disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Nomor Telepon <span className="required">*</span>
          </label>
          <input
            id="phone" type="tel" name="phone"
            placeholder="cth. 081234567890"
            value={formData.phone} onChange={handleChange}
            required className="form-input" disabled={isSubmitting}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary"
            onClick={handleReset} disabled={isSubmitting}>
            Reset
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <><span className="btn-spinner"></span>Menyimpan...</>
            ) : (
              <><span>↑</span> Simpan ke Database</>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
