<?php

namespace App\Http\Controllers;

use App\Models\WishlistItem;
use App\Models\Tag;
use Illuminate\Http\Request;

class WishlistItemController extends Controller
{
    public function index(Request $request)
    {
        $query = WishlistItem::with(['tags', 'messages']);

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('type', $request->category);
        }

        $items = $query->orderByRaw("CASE WHEN status = 'done' THEN 1 ELSE 0 END")
                       ->orderBy('created_at', 'desc')
                       ->get();

        $stats = [
            'all' => WishlistItem::count(),
            'bug' => WishlistItem::where('type', 'bug')->count(),
            'feature_update' => WishlistItem::where('type', 'feature_update')->count(),
            'feature_add' => WishlistItem::where('type', 'feature_add')->count(),
        ];

        $statusStats = [
            'pending' => WishlistItem::where('status', 'pending')->count(),
            'process' => WishlistItem::where('status', 'process')->count(),
            'done' => WishlistItem::where('status', 'done')->count(),
        ];

        $allTags = Tag::all();

        if ($request->ajax()) {
            return response()->json([
                'items' => $items,
                'stats' => $stats,
                'statusStats' => $statusStats,
            ]);
        }

        return view('wishlist.index', compact('items', 'stats', 'statusStats', 'allTags'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'type' => 'required|in:bug,feature_update,feature_add',
            'tags' => 'nullable|string',
            'attachment' => 'nullable|file|max:10240',
        ]);

        $item = new WishlistItem();
        $item->title = $request->title;
        $item->description = $request->description;
        $item->type = $request->type;
        $item->status = 'pending';

        if ($request->hasFile('attachment')) {
            $path = $request->file('attachment')->store('attachments', 'public');
            $item->attachment_url = $path;
        }

        $item->save();

        if ($request->tags) {
            $tagNames = array_map('trim', explode(',', $request->tags));
            $tagIds = [];
            foreach ($tagNames as $name) {
                if (!empty($name)) {
                    $tag = Tag::firstOrCreate(['name' => $name]);
                    $tagIds[] = $tag->id;
                }
            }
            $item->tags()->sync($tagIds);
        }

        $item->load('tags', 'messages');

        if ($request->ajax()) {
            $stats = [
                'all' => WishlistItem::count(),
                'bug' => WishlistItem::where('type', 'bug')->count(),
                'feature_update' => WishlistItem::where('type', 'feature_update')->count(),
                'feature_add' => WishlistItem::where('type', 'feature_add')->count(),
            ];
            $statusStats = [
                'pending' => WishlistItem::where('status', 'pending')->count(),
                'process' => WishlistItem::where('status', 'process')->count(),
                'done' => WishlistItem::where('status', 'done')->count(),
            ];
            return response()->json([
                'item' => $item,
                'stats' => $stats,
                'statusStats' => $statusStats,
            ]);
        }

        return redirect()->route('wishlist.index')->with('success', 'Item created successfully!');
    }

    public function update(Request $request, WishlistItem $wishlistItem)
    {
        $request->validate([
            'status' => 'required|in:pending,process,done',
        ]);

        $wishlistItem->update(['status' => $request->status]);

        if ($request->ajax()) {
            $stats = [
                'all' => WishlistItem::count(),
                'bug' => WishlistItem::where('type', 'bug')->count(),
                'feature_update' => WishlistItem::where('type', 'feature_update')->count(),
                'feature_add' => WishlistItem::where('type', 'feature_add')->count(),
            ];
            $statusStats = [
                'pending' => WishlistItem::where('status', 'pending')->count(),
                'process' => WishlistItem::where('status', 'process')->count(),
                'done' => WishlistItem::where('status', 'done')->count(),
            ];
            return response()->json([
                'item' => $wishlistItem,
                'stats' => $stats,
                'statusStats' => $statusStats,
            ]);
        }

        return redirect()->back()->with('success', 'Status updated successfully!');
    }

    public function destroy(Request $request, WishlistItem $wishlistItem)
    {
        $wishlistItem->delete();

        if ($request->ajax()) {
            $stats = [
                'all' => WishlistItem::count(),
                'bug' => WishlistItem::where('type', 'bug')->count(),
                'feature_update' => WishlistItem::where('type', 'feature_update')->count(),
                'feature_add' => WishlistItem::where('type', 'feature_add')->count(),
            ];
            $statusStats = [
                'pending' => WishlistItem::where('status', 'pending')->count(),
                'process' => WishlistItem::where('status', 'process')->count(),
                'done' => WishlistItem::where('status', 'done')->count(),
            ];
            return response()->json([
                'stats' => $stats,
                'statusStats' => $statusStats,
            ]);
        }

        return redirect()->back()->with('success', 'Item deleted successfully!');
    }
}
