@extends('admin.layout')

@section('content')
    <h1>Packages</h1>
    <div class="card" style="margin-bottom:24px; max-width:480px;">
        <h3 style="margin-top:0">Add package</h3>
        <form method="POST" action="{{ route('admin.packages.store') }}">
            @csrf
            <div class="field"><input name="name" placeholder="Name" required></div>
            <div class="field"><textarea name="description" placeholder="Description"></textarea></div>
            <div class="field"><input name="price" type="number" step="0.01" placeholder="Price" required></div>
            <div class="field"><input name="listing_limit" type="number" placeholder="Listing limit" required></div>
            <div class="field"><input name="duration_days" type="number" placeholder="Duration (days)" value="30" required></div>
            <button class="btn primary">Create package</button>
        </form>
    </div>
    <table>
        <thead><tr><th>Name</th><th>Price</th><th>Limit</th><th>Days</th><th>Active</th><th>Actions</th></tr></thead>
        <tbody>
        @forelse ($packages as $package)
            <tr>
                <td>{{ $package->name }}<br><small>{{ $package->description }}</small></td>
                <td>{{ number_format($package->price, 2) }}</td>
                <td>{{ $package->listing_limit }}</td>
                <td>{{ $package->duration_days }}</td>
                <td>{{ $package->is_active ? 'Yes' : 'No' }}</td>
                <td><form class="inline" method="POST" action="{{ route('admin.packages.delete', $package) }}" onsubmit="return confirm('Delete package?')">@csrf @method('DELETE')<button class="btn red">Delete</button></form></td>
            </tr>
        @empty
            <tr><td colspan="6">No packages yet.</td></tr>
        @endforelse
        </tbody>
    </table>
@endsection
