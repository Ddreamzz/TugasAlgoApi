<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Semua route di sini otomatis diberi prefix /api
|
| GET    /api/users        → index()   — ambil semua user
| POST   /api/users        → store()   — tambah user baru
| GET    /api/users/{id}   → show()    — ambil satu user
| DELETE /api/users/{id}   → destroy() — hapus user
|
*/

Route::apiResource('users', UserController::class)->only([
    'index',
    'store',
    'show',
    'destroy',
]);
