import api from '../api/axiosInstance'
import { useState } from 'react'
import './UserTable.css'

export default function UserTable({ users, onDelete }) {
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus user ini?')) return
    setDeletingId(id)
    try {
      await api.delete(`/users/${id}`)
      if (onDelete) onDelete() // refresh list
    } catch (err) {
      alert('Gagal menghapus user: ' + (err.response?.data?.message || err.message))
    } finally {
      setDeletingId(null)
    }
  }

  if (!users || users.length === 0) {
    return (
      <div className="table-empty">
        <span className="empty-icon">◎</span>
        <p>Tidak ada data yang ditemukan.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper animate-in">
      <table className="user-table">
        <thead>
          <tr>
            <th className="col-id">ID</th>
            <th>Nama</th>
            <th>Email</th>
            <th className="col-hide-sm">Telepon</th>
            <th className="col-hide-sm">Dibuat</th>
            <th className="col-action">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={user.id} className="table-row" style={{ animationDelay: `${i * 0.04}s` }}>
              <td><span className="id-badge">#{user.id}</span></td>
              <td>
                <div className="user-name-cell">
                  <span className="user-avatar">{user.name.charAt(0).toUpperCase()}</span>
                  <div>
                    <p className="user-name">{user.name}</p>
                  </div>
                </div>
              </td>
              <td>
                <a href={`mailto:${user.email}`} className="user-email">{user.email}</a>
              </td>
              <td className="col-hide-sm">
                <span className="user-phone">{user.phone}</span>
              </td>
              <td className="col-hide-sm">
                <span className="user-phone">
                  {new Date(user.created_at).toLocaleDateString('id-ID')}
                </span>
              </td>
              <td className="col-action">
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(user.id)}
                  disabled={deletingId === user.id}
                >
                  {deletingId === user.id ? '...' : '✕'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
