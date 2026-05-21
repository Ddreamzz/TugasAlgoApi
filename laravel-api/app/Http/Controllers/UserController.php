<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    /**
     * GET /api/users
     * Ambil semua data user dari database
     */
    public function index(): JsonResponse
    {
        $users = User::orderBy('created_at', 'desc')->get();

        return response()->json($users, 200);
    }

    /**
     * POST /api/users
     * Simpan user baru ke database
     */
    public function store(Request $request): JsonResponse
    {
        // Validasi input
        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'phone' => 'required|string|max:20',
        ]);

        // Simpan ke database
        $user = User::create($validated);

        return response()->json($user, 201);
    }

    /**
     * GET /api/users/{id}
     * Ambil satu user berdasarkan ID
     */
    public function show(string $id): JsonResponse
    {
        $user = User::findOrFail($id);

        return response()->json($user, 200);
    }

    /**
     * DELETE /api/users/{id}
     * Hapus user berdasarkan ID
     */
    public function destroy(string $id): JsonResponse
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'message' => 'User berhasil dihapus.',
        ], 200);
    }
}
