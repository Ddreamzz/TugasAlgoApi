import { useState } from 'react'
import { Link } from 'react-router-dom'
import AddUserForm from '../components/AddUserForm'
import './AddUserPage.css'

export default function AddUserPage() {
  const [submittedUsers, setSubmittedUsers] = useState([])

  const handleSuccess = (newUser) => {
    setSubmittedUsers((prev) => [newUser, ...prev])
  }

  return (
    <div className="page-container">
      <div className="page-header-post animate-in">
        <div>
          <div className="page-label-post">Praktikum 2</div>
          <h1 className="page-title-post">Tambah Pengguna</h1>
          <p className="page-desc-post">
            Mengirim data ke{' '}
            <span className="api-link-post">Laravel API → MySQL</span>{' '}
            menggunakan method <span className="method-badge-post">POST</span>
          </p>
        </div>
        <Link to="/" className="back-link">← Lihat Daftar Pengguna</Link>
      </div>

      <div className="post-layout">
        <div className="post-form-col">
          <AddUserForm onSuccess={handleSuccess} />
        </div>
        <div className="post-history-col">
          <div className="history-card animate-in">
            <div className="history-header">
              <h3 className="history-title">Riwayat Submit Sesi Ini</h3>
              <span className="history-count">{submittedUsers.length}</span>
            </div>
            {submittedUsers.length === 0 ? (
              <div className="history-empty">
                <span className="history-empty-icon">◎</span>
                <p>Belum ada data yang dikirim.</p>
                <p className="history-empty-sub">Data tersimpan permanen di MySQL.</p>
              </div>
            ) : (
              <div className="history-list">
                {submittedUsers.map((user, i) => (
                  <div key={i} className="history-item animate-in">
                    <div className="history-avatar">
                      {user.name?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="history-info">
                      <p className="history-name">{user.name}</p>
                      <p className="history-email">{user.email}</p>
                      <p className="history-phone">{user.phone}</p>
                    </div>
                    <div className="history-id">
                      <span className="id-tag">id: {user.id}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="note-box animate-in">
            <p className="note-title">✓ Data Tersimpan di MySQL</p>
            <p className="note-text">
              Berbeda dengan JSONPlaceholder, data yang kamu kirim sekarang <strong>tersimpan permanen</strong> di database MySQL melalui Laravel. Cek tab Praktikum 1 setelah submit!
            </p>
          </div>
        </div>
      </div>

      <div className="endpoint-info-post">
        <span className="endpoint-method-post">POST</span>
        <span className="endpoint-url-post">{import.meta.env.VITE_API_URL}/users</span>
      </div>
    </div>
  )
}
