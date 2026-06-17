<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Models\Payment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Package::where('is_active', true)->get());
    }

    /**
     * Stub payment gateway: creates a payment record and marks it successful.
     * Replace with a real gateway (Razorpay/Stripe) integration later.
     */
    public function purchase(Request $request, Package $package): JsonResponse
    {
        $payment = Payment::create([
            'user_id' => $request->user()->id,
            'package_id' => $package->id,
            'amount' => $package->price,
            'reference' => 'PAY-'.strtoupper(Str::random(10)),
            'status' => 'success',
        ]);

        return response()->json([
            'message' => 'Package purchased',
            'payment' => $payment,
        ], 201);
    }
}
