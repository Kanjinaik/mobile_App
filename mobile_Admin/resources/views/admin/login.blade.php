<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Admin Login — RealEstate Reels</title>
    <style>
        body { margin:0; font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif; background:#fafafa; }
        .login-wrap { display:flex; align-items:center; justify-content:center; min-height:100vh; }
        .login-box { background:#fff; border:1px solid #dbdbdb; border-radius:12px; padding:32px; width:340px; }
        .login-box h1 { color:#e1306c; text-align:center; margin-top:0; }
        .login-box input { width:100%; padding:10px; margin:6px 0; border:1px solid #dbdbdb; border-radius:8px; box-sizing:border-box; }
        .btn { width:100%; padding:10px; border:none; border-radius:8px; background:#e1306c; color:#fff; font-size:15px; cursor:pointer; margin-top:8px; }
        .error { color:#b42318; font-size:13px; margin:4px 0; }
        .hint { color:#8e8e8e; font-size:12px; text-align:center; margin-top:14px; }
    </style>
</head>
<body>
    <div class="login-wrap">
        <div class="login-box">
            <h1>RealEstate Reels</h1>
            <form method="POST" action="{{ route('admin.login.post') }}">
                @csrf
                @error('email')<div class="error">{{ $message }}</div>@enderror
                <input type="email" name="email" placeholder="Email" value="{{ old('email') }}" required>
                <input type="password" name="password" placeholder="Password" required>
                <button class="btn">Sign in</button>
            </form>
            <div class="hint">Admin access only</div>
        </div>
    </div>
</body>
</html>
