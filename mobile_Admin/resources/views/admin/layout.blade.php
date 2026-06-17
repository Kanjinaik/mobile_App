<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>RealEstate Reels — Admin</title>
    <style>
        :root { --primary:#e1306c; --bg:#fafafa; --card:#fff; --border:#dbdbdb; --text:#262626; }
        * { box-sizing: border-box; }
        body { margin:0; font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; background:var(--bg); color:var(--text); }
        header { background:var(--card); border-bottom:1px solid var(--border); padding:12px 20px; display:flex; align-items:center; justify-content:space-between; }
        header .brand { font-weight:700; font-size:18px; color:var(--primary); }
        .layout { display:flex; min-height:calc(100vh - 53px); }
        nav { width:220px; background:var(--card); border-right:1px solid var(--border); padding:16px 0; }
        nav a { display:block; padding:10px 20px; color:var(--text); text-decoration:none; font-size:14px; }
        nav a:hover, nav a.active { background:#fafafa; color:var(--primary); border-left:3px solid var(--primary); }
        nav .section { padding:10px 20px 4px; font-size:11px; text-transform:uppercase; color:#8e8e8e; }
        main { flex:1; padding:24px; }
        h1 { font-size:22px; margin:0 0 16px; }
        .cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:16px; margin-bottom:24px; }
        .card { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:18px; }
        .card .num { font-size:28px; font-weight:700; }
        .card .label { color:#8e8e8e; font-size:13px; }
        table { width:100%; border-collapse:collapse; background:var(--card); border:1px solid var(--border); border-radius:10px; overflow:hidden; }
        th, td { text-align:left; padding:10px 12px; border-bottom:1px solid var(--border); font-size:14px; vertical-align:middle; }
        th { background:#fafafa; font-size:12px; text-transform:uppercase; color:#8e8e8e; }
        .badge { padding:2px 8px; border-radius:20px; font-size:12px; }
        .badge.approved { background:#e6f9ed; color:#1a7f37; }
        .badge.pending { background:#fff6e0; color:#9a6700; }
        .badge.rejected { background:#fde8e8; color:#b42318; }
        .btn { display:inline-block; padding:6px 12px; border:none; border-radius:6px; cursor:pointer; font-size:13px; text-decoration:none; color:#fff; }
        .btn.green { background:#1a7f37; } .btn.red { background:#b42318; } .btn.gray { background:#6b7280; }
        .btn.primary { background:var(--primary); }
        form.inline { display:inline; }
        .thumb { width:54px; height:54px; object-fit:cover; border-radius:6px; }
        .alert { background:#e6f9ed; color:#1a7f37; padding:10px 14px; border-radius:8px; margin-bottom:16px; }
        .login-wrap { display:flex; align-items:center; justify-content:center; min-height:100vh; }
        .login-box { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:32px; width:340px; }
        .login-box h1 { color:var(--primary); text-align:center; }
        .login-box input { width:100%; padding:10px; margin:6px 0; border:1px solid var(--border); border-radius:8px; }
        .error { color:#b42318; font-size:13px; margin:4px 0; }
        .field { margin-bottom:10px; }
        .field input, .field textarea { width:100%; padding:8px; border:1px solid var(--border); border-radius:8px; }
    </style>
</head>
<body>
    <header>
        <div class="brand">RealEstate Reels — Admin</div>
        <form method="POST" action="{{ route('admin.logout') }}">@csrf<button class="btn gray">Logout</button></form>
    </header>
    <div class="layout">
        <nav>
            <a href="{{ route('admin.dashboard') }}" class="{{ request()->routeIs('admin.dashboard') ? 'active' : '' }}">Dashboard</a>
            <div class="section">Listings</div>
            <a href="{{ route('admin.listings', 'image') }}">Image Listing</a>
            <a href="{{ route('admin.listings', 'video') }}">Video Listing</a>
            <a href="{{ route('admin.status', 'pending') }}">Pending List</a>
            <a href="{{ route('admin.status', 'approved') }}">Approved List</a>
            <a href="{{ route('admin.status', 'rejected') }}">Rejected List</a>
            <div class="section">Manage</div>
            <a href="{{ route('admin.users') }}">User Database</a>
            <a href="{{ route('admin.packages') }}">Packages</a>
            <a href="{{ route('admin.payments') }}">Payment Gateway</a>
        </nav>
        <main>
            @if (session('status'))
                <div class="alert">{{ session('status') }}</div>
            @endif
            @yield('content')
        </main>
    </div>
</body>
</html>
