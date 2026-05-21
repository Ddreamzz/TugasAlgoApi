import axios from 'axios'

/**
 * Instance axios dengan base URL ke Laravel API
 * URL diambil dari .env → VITE_API_URL
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

export default api
