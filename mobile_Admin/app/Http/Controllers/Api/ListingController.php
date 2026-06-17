<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ListingController extends Controller
{
    /**
     * Public feed of approved listings, filterable by type (image|video).
     */
    public function index(Request $request): JsonResponse
    {
        $query = Listing::query()
            ->with('user:id,name,contact')
            ->where('status', 'approved')
            ->latest();

        if (in_array($request->query('type'), ['image', 'video'], true)) {
            $query->where('type', $request->query('type'));
        }

        return response()->json($query->paginate(20));
    }

    public function show(Listing $listing): JsonResponse
    {
        return response()->json($listing->load('user:id,name,contact'));
    }

    /**
     * Authenticated user's own listings.
     */
    public function mine(Request $request): JsonResponse
    {
        $listings = $request->user()->listings()->latest()->get();

        return response()->json($listings);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'type' => ['required', 'in:image,video'],
            'title' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'contact' => ['required', 'string', 'max:50'],
            'price' => ['nullable', 'numeric'],
            'location' => ['nullable', 'string', 'max:255'],
            'media' => ['required', 'file', 'max:51200'],
        ]);

        $path = $request->file('media')->store('listings', 'public');

        $listing = $request->user()->listings()->create([
            'type' => $data['type'],
            'title' => $data['title'] ?? null,
            'description' => $data['description'] ?? null,
            'contact' => $data['contact'],
            'price' => $data['price'] ?? null,
            'location' => $data['location'] ?? null,
            'media_path' => $path,
            'status' => 'pending',
        ]);

        return response()->json($listing, 201);
    }

    public function destroy(Request $request, Listing $listing): JsonResponse
    {
        abort_unless($listing->user_id === $request->user()->id, 403);

        $listing->delete();

        return response()->json(['message' => 'Listing deleted']);
    }
}
