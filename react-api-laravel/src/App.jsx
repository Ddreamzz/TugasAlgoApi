import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import UserListPage from './pages/UserListPage'
import AddUserPage from './pages/AddUserPage'
import './styles/App.css'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-icon">⬡</span>
          <span className="brand-text">
            React<span className="brand-accent">API</span>
          </span>
        </div>

        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            <span className="nav-icon">◈</span>
            Praktikum 1
            <span className="nav-badge">GET</span>
          </NavLink>
          <NavLink
            to="/tambah"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            <span className="nav-icon">◉</span>
            Praktikum 2
            <span className="nav-badge nav-badge--green">POST</span>
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<UserListPage />} />
          <Route path="/tambah" element={<AddUserPage />} />
        </Routes>
      </main>
      <footer className="footer">
        <span>Praktikum Integrasi API — JSONPlaceholder</span>
        <span className="footer-tech">React + Axios + React Router DOM</span>
      </footer>
    </div>
  )
}
