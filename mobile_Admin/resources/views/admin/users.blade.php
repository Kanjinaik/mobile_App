@extends('admin.layout')

@section('content')
    <h1>User Database</h1>
    <table>
        <thead>
            <tr><th>ID</th><th>Name</th><th>Email (Gmail)</th><th>Contact</th><th>Listings</th><th>Admin</th><th>Actions</th></tr>
        </thead>
        <tbody>
        @forelse ($users as $user)
            <tr>
                <td>{{ $user->id }}</td>
                <td>{{ $user->name }}</td>
                <td>{{ $user->email }}</td>
                <td>{{ $user->contact ?? '—' }}</td>
                <td>{{ $user->listings_count }}</td>
                <td>{{ $user->is_admin ? 'Yes' : 'No' }}</td>
                <td>
                    <form class="inline" method="POST" action="{{ route('admin.users.delete', $user) }}" onsubmit="return confirm('Delete this user and all their data?')">@csrf @method('DELETE')<button class="btn red">Delete</button></form>
                </td>
            </tr>
        @empty
            <tr><td colspan="7">No users found.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div style="margin-top:16px">{{ $users->links() }}</div>
@endsection
