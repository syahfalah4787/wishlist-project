<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WishlistItemController;

Route::get('/', function () {
    return redirect()->route('wishlist.index');
});

Route::get('/wishlist', [WishlistItemController::class, 'index'])->name('wishlist.index');
Route::post('/wishlist', [WishlistItemController::class, 'store'])->name('wishlist.store');
Route::put('/wishlist/{wishlistItem}', [WishlistItemController::class, 'update'])->name('wishlist.update');
Route::delete('/wishlist/{wishlistItem}', [WishlistItemController::class, 'destroy'])->name('wishlist.destroy');
