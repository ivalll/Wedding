<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('invitations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            // Nama Panggilan (untuk judul utama)
            $table->string('groom_name'); // Mempelai Pria
            $table->string('bride_name'); // Mempelai Wanita
            
            // URL Unik
            $table->string('slug')->unique();

            // Detail Tambahan (bisa diisi nanti di halaman editor)
            $table->string('groom_fullname')->nullable();
            $table->string('bride_fullname')->nullable();
            $table->string('groom_parents')->nullable();
            $table->string('bride_parents')->nullable();
            $table->text('story')->nullable();
            $table->string('music_url')->nullable();
            
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('invitations');
    }
};
