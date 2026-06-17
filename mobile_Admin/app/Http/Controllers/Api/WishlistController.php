<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $listings = Listing::query()
            ->with('user:id,name,contact')
            ->whereIn('id', $request->user()->wishlists()->pluck('listing_id'))
            ->latest()
            ->get();

        return response()->json($listings);
    }

    public function toggle(Request $request, Listing $listing): JsonResponse
    {
        $existing = $request->user()->wishlists()->where('listing_id', $listing->id)->first();

        if ($existing) {
            $existing->delete();

            return response()->json(['wishlisted' => false]);
        }

        $request->user()->wishlists()->create(['listing_id' => $listing->id]);

        return response()->json(['wishlisted' => true]);
    }
}
