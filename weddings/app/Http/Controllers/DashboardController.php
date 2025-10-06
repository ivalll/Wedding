<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Menampilkan halaman dasbor utama.
     */
    public function index()
    {
         /** @var \App\Models\User $user */ // <-- Perbaikan format komentar PHPDoc
        $user = Auth::user();

        // Mengambil undangan milik user yang sedang login
        $invitations = $user->invitations()->latest()->get();

        return Inertia::render('Dashboard', [
            'invitations' => $invitations
        ]);
    }
}