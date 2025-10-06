<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Invitation;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;

class InvitationController extends Controller
{
    public function show(Invitation $invitation)
    {
        // Ambil nama tamu dari query parameter 'to'.
        $guestName = request()->query('to', 'Tamu Undangan');

        // Render komponen React, dan pastikan kita memuat relasi 'events'.
        return Inertia::render('Invitations/Show', [
            'invitation' => $invitation->load('events'), // Eager load relasi events
            'guestName'  => $guestName,
        ]);
    }
    /**
     * Store a newly created invitation in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'groom_name' => 'required|string|max:255',
            'bride_name' => 'required|string|max:255',
        ]);
        
        /** @var \App\Models\User $user */
        $user = Auth::user();
        $user->invitations()->create([
            'groom_name' => $request->groom_name,
            'bride_name' => $request->bride_name,
        ]);

        return redirect()->route('dashboard')->with('success', 'Undangan berhasil dibuat!');
    }

    public function edit(Invitation $invitation)
    {
        if ($invitation->user_id !== auth()->id()) {
            abort(403);
        }

        return Inertia::render('Invitations/Edit', [
            // Muat undangan beserta relasi events-nya
            'invitation' => $invitation->load('events'),
        ]);
    }

    public function update(Request $request, Invitation $invitation)
    {
        // Pastikan pengguna hanya bisa mengupdate undangannya sendiri
        if ($invitation->user_id !== Auth::user()->id) {
            abort(403);
        }

        // 1. Validasi semua data sekaligus (lebih aman dan atomik)
        $validatedData = $request->validate([
            'groom_name' => 'required|string|max:255',
            'bride_name' => 'required|string|max:255',
            'groom_fullname' => 'nullable|string|max:255',
            'bride_fullname' => 'nullable|string|max:255',
            'groom_parents' => 'nullable|string|max:255',
            'bride_parents' => 'nullable|string|max:255',
            'events' => 'nullable|array',
            'events.*.id' => 'nullable|exists:events,id', // Pastikan id event (jika ada) valid
            'events.*.title' => 'required_with:events|string|max:255',
            'events.*.event_date' => 'required_with:events|date',
            'events.*.start_time' => 'required_with:events|date_format:H:i',
            'events.*.address' => 'required_with:events|string',
            'events.*.map_url' => 'nullable|url',
        ]);
        
        // 2. Update data utama undangan
        $invitation->update($validatedData);

        // 3. Sinkronisasi data acara (Update, Create, dan Delete)
        if (isset($validatedData['events'])) {
            $eventIdsFromRequest = [];

            // Lakukan Update atau Create untuk setiap event yang dikirim
            foreach ($validatedData['events'] as $eventData) {
                $event = $invitation->events()->updateOrCreate(
                    ['id' => $eventData['id'] ?? null], // Cari berdasarkan ID, atau buat baru jika ID null
                    $eventData
                );
                $eventIdsFromRequest[] = $event->id;
            }

            // Hapus event yang ada di database tapi tidak ada dalam request terakhir
            $invitation->events()->whereNotIn('id', $eventIdsFromRequest)->delete();
        } else {
            // Jika tidak ada array 'events' sama sekali, hapus semua event terkait
            $invitation->events()->delete();
        }

        return back()->with('success', 'Data berhasil diperbarui!');
    }

    /**
     * Menyimpan data RSVP dan ucapan dari tamu.
     */
    public function storeRsvp(Request $request, Invitation $invitation)
    {
        $validated = $request->validate([
            'guest_name' => 'required|string|max:255',
            'status' => 'required|in:attending,not_attending',
            'message' => 'nullable|string|max:5000',
        ]);

        $invitation->rsvps()->create($validated);

        return redirect(route('invitations.show', $invitation->slug) . '#guestbook')
            ->with('success', 'Terima kasih atas konfirmasi dan ucapannya!');
    }
}
