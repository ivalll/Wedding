<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InvitationController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- Rute Publik (Non-Spesifik) ---
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('welcome');


// --- Rute Dasbor & Pengguna (Hanya untuk user yang sudah login) ---
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Mengelompokkan semua route yang berhubungan dengan undangan di dasbor
    Route::prefix('dashboard')->name('invitations.')->group(function () {
        Route::post('/invitations', [InvitationController::class, 'store'])->name('store');
        Route::get('/invitations/{invitation}/edit', [InvitationController::class, 'edit'])->name('edit');
        Route::patch('/invitations/{invitation}', [InvitationController::class, 'update'])->name('update');
    });

    // Profile Routes
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


require __DIR__.'/auth.php';


// --- Rute Publik Spesifik (Harus di paling bawah) ---
// Route untuk menampilkan undangan publik
Route::get('/{invitation:slug}', [InvitationController::class, 'show'])->name('invitations.show');

