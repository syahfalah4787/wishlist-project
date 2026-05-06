<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WishlistItem extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'description', 'type', 'status', 'attachment_url'];

    public function tags()
    {
        return $this->belongsToMany(Tag::class, 'wishlist_tag');
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }
}
