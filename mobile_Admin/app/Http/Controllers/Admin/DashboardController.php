<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use App\Models\Package;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function index(): View
    {
        return view('admin.dashboard', [
            'usersCount' => User::count(),
            'pendingCount' => Listing::where('status', 'pending')->count(),
            'approvedCount' => Listing::where('status', 'approved')->count(),
            'rejectedCount' => Listing::where('status', 'rejected')->count(),
            'imageCount' => Listing::where('type', 'image')->count(),
            'videoCount' => Listing::where('type', 'video')->count(),
        ]);
    }

    public function listings(Request $request, string $type): View
    {
        $listings = Listing::with('user')
            ->where('type', $type)
            ->latest()
            ->paginate(15);

        return view('admin.listings', [
            'listings' => $listings,
            'heading' => ucfirst($type).' Listings',
        ]);
    }

    public function status(Request $request, string $status): View
    {
        $listings = Listing::with('user')
            ->where('status', $status)
            ->latest()
            ->paginate(15);

        return view('admin.listings', [
            'listings' => $listings,
            'heading' => ucfirst($status).' List',
        ]);
    }

    public function approve(Listing $listing): RedirectResponse
    {
        $listing->update(['status' => 'approved']);

        return back()->with('status', 'Listing approved.');
    }

    public function reject(Listing $listing): RedirectResponse
    {
        $listing->update(['status' => 'rejected']);

        return back()->with('status', 'Listing rejected.');
    }

    public function deleteListing(Listing $listing): RedirectResponse
    {
        $listing->delete();

        return back()->with('status', 'Listing deleted.');
    }

    public function users(): View
    {
        return view('admin.users', [
            'users' => User::withCount('listings')->latest()->paginate(15),
        ]);
    }

    public function deleteUser(User $user): RedirectResponse
    {
        $user->delete();

        return back()->with('status', 'User deleted.');
    }

    public function packages(): View
    {
        return view('admin.packages', [
            'packages' => Package::latest()->get(),
        ]);
    }

    public function storePackage(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'listing_limit' => ['required', 'integer', 'min:0'],
            'duration_days' => ['required', 'integer', 'min:1'],
        ]);

        Package::create($data + ['is_active' => true]);

        return back()->with('status', 'Package created.');
    }

    public function deletePackage(Package $package): RedirectResponse
    {
        $package->delete();

        return back()->with('status', 'Package deleted.');
    }

    public function payments(): View
    {
        return view('admin.payments', [
            'payments' => Payment::with(['user', 'package'])->latest()->paginate(15),
        ]);
    }
}
