import { useState, useEffect } from 'react'
import api from '../api/axiosInstance'
import UserTable from '../components/UserTable'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import './UserListPage.css'

export default function UserListPage() {
  const [users, setUsers]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [search, setSearch]   = useState('')

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      // GET /api/users → Laravel
      const response = await api.get('/users')
      setUsers(response.data)
    } catch (err) {
      setError(err.message || 'Gagal mengambil data dari server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-container">
      <div className="page-header animate-in">
        <div className="page-header-left">
          <div className="page-label">Praktikum 1</div>
          <h1 className="page-title">Daftar Pengguna</h1>
          <p className="page-desc">
            Mengambil data dari{' '}
            <span className="api-link">Laravel API → MySQL</span>{' '}
            menggunakan method <span className="method-badge">GET</span>
          </p>
        </div>
        <div className="status-badge-group">
          {loading && (
            <span className="status-badge status-badge--loading">
              <span className="status-dot status-dot--pulse"></span>
              Memuat...
            </span>
          )}
          {!loading && !error && (
            <span className="status-badge status-badge--ok">
              <span className="status-dot"></span>
              {filteredUsers.length} / {users.length} data
            </span>
          )}
        </div>
      </div>

      {!loading && !error && (
        <div className="search-row animate-in">
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Cari berdasarkan nama atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>
        </div>
      )}

      {loading  && <LoadingSpinner text="Mengambil data dari Laravel API..." />}
      {error    && <ErrorMessage message={error} onRetry={fetchUsers} />}
      {!loading && !error && <UserTable users={filteredUsers} onDelete={fetchUsers} />}

      <div className="endpoint-info">
        <span className="endpoint-method">GET</span>
        <span className="endpoint-url">{import.meta.env.VITE_API_URL}/users</span>
      </div>
    </div>
  )
}
