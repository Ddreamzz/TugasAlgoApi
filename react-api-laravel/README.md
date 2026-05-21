# React Frontend — Terhubung ke Laravel + MySQL

React app untuk Praktikum Integrasi API, sudah terhubung ke **Laravel API** (bukan JSONPlaceholder).

## Cara Menjalankan

```bash
# 1. Pastikan Laravel backend sudah berjalan di http://localhost:8000
# (lihat folder laravel-api/README.md)

# 2. Install dependencies
npm install

# 3. Sesuaikan URL backend jika perlu (default: localhost:8000)
# Edit file .env:
VITE_API_URL=http://localhost:8000/api

# 4. Jalankan React
npm run dev
# Buka http://localhost:5173
```

## Fitur

| Halaman | Method | Keterangan |
|---------|--------|-----------|
| `/` (Praktikum 1) | GET | Ambil & tampilkan semua user dari MySQL |
| `/tambah` (Praktikum 2) | POST | Form simpan user baru ke MySQL |
| Tombol ✕ di tabel | DELETE | Hapus user dari MySQL |

## Struktur Tambahan

```
src/
├── api/
│   └── axiosInstance.js   ← konfigurasi axios ke Laravel
```
