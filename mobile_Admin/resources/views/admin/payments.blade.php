@extends('admin.layout')

@section('content')
    <h1>Payment Gateway</h1>
    <p style="color:#8e8e8e">Payments recorded via the in-app stub gateway. Swap in Razorpay/Stripe for production.</p>
    <table>
        <thead><tr><th>Reference</th><th>User</th><th>Package</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
        @forelse ($payments as $payment)
            <tr>
                <td>{{ $payment->reference }}</td>
                <td>{{ $payment->user->name ?? '—' }}</td>
                <td>{{ $payment->package->name ?? '—' }}</td>
                <td>{{ number_format($payment->amount, 2) }}</td>
                <td><span class="badge {{ $payment->status === 'success' ? 'approved' : ($payment->status === 'failed' ? 'rejected' : 'pending') }}">{{ ucfirst($payment->status) }}</span></td>
                <td>{{ $payment->created_at->format('Y-m-d H:i') }}</td>
            </tr>
        @empty
            <tr><td colspan="6">No payments yet.</td></tr>
        @endforelse
        </tbody>
    </table>
    <div style="margin-top:16px">{{ $payments->links() }}</div>
@endsection
