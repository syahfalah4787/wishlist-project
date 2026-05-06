<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    use HasFactory;

    protected $fillable = ['wishlist_item_id', 'content'];

    public function wishlistItem()
    {
        return $this->belongsTo(WishlistItem::class);
    }
}
