<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Invitation extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'groom_name',
        'bride_name',
        'slug',
        'groom_fullname',
        'bride_fullname',
        'groom_parents',
        'bride_parents',
        'story',
        'music_url',
        'status',
    ];

    /**
     * Boot the model.
     * Automatically generate a unique slug when creating an invitation.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($invitation) {
            $baseSlug = Str::slug($invitation->groom_name . '-dan-' . $invitation->bride_name);
            $slug = $baseSlug;
            $count = 1;
            while (static::where('slug', $slug)->exists()) {
                $slug = $baseSlug . '-' . $count++;
            }
            $invitation->slug = $slug;
        });
    }


    /**
     * Get the user that owns the invitation.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    public function events(): HasMany
    {
        return $this->hasMany(Event::class);
    }
}
