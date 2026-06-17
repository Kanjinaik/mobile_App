@extends('admin.layout')

@section('content')
    <h1>{{ $heading }}</h1>
    <table>
        <thead>
            <tr>
                <th>Media</th><th>Title</th><th>Type</th><th>Owner</th><th>Contact</th><th>Status</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
        @forelse ($listings as $listing)
            <tr>
                <td>
                    @if ($listing->type === 'image')
                        <img src="{{ $listing->media_url }}" class="thumb" alt="">
                    @else
                        <span>🎬 video</span>
                    @endif
                </td>
                <td>{{ $listing->title ?? '—' }}<br><small>{{ \Illuminate\Support\Str::limit($listing->description, 40) }}</small></td>
                <td>{{ ucfirst($listing->type) }}</td>
                <td>{{ $listing->user->name ?? '—' }}</td>
                <td>{{ $listing->contact }}</td>
                <td><span class="badge {{ $listing->status }}">{{ ucfirst($listing->status) }}</span></td>
                <td>
                    @if ($listing->status !== 'approved')
                        <form class="inline" method="POST" action="{{ route('admin.listings.approve', $listing) }}">@csrf<button class="btn green">Approve</button></form>
                    @endif
                    @if ($listing->status !== 'rejected')
                        <form class="inline" method="POST" action="{{ route('admin.listings.reject', $listing) }}">@csrf<button class="btn red">Reject</button></form>
                    @endif
                    <form class="inline" method="POST" action="{{ route('admin.listings.delete', $listing) }}" onsubmit="return confirm('Delete this listing?')">@csrf @method('DELETE')<button class="btn gray">Delete</button></form>
                </td>
            </tr>
        @empty
            <tr><td colspan="7">No listings found.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div style="margin-top:16px">{{ $listings->links() }}</div>
@endsection
