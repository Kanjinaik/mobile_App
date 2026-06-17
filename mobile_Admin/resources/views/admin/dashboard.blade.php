@extends('admin.layout')

@section('content')
    <h1>Dashboard</h1>
    <div class="cards">
        <div class="card"><div class="num">{{ $usersCount }}</div><div class="label">Users</div></div>
        <div class="card"><div class="num">{{ $pendingCount }}</div><div class="label">Pending</div></div>
        <div class="card"><div class="num">{{ $approvedCount }}</div><div class="label">Approved</div></div>
        <div class="card"><div class="num">{{ $rejectedCount }}</div><div class="label">Rejected</div></div>
        <div class="card"><div class="num">{{ $imageCount }}</div><div class="label">Image Listings</div></div>
        <div class="card"><div class="num">{{ $videoCount }}</div><div class="label">Video Listings</div></div>
    </div>
@endsection
