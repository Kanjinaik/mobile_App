<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\DashboardController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/admin');

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('login', [AuthController::class, 'login'])->name('login.post');
    Route::post('logout', [AuthController::class, 'logout'])->name('logout');

    Route::middleware('admin')->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::get('listings/{type}', [DashboardController::class, 'listings'])
            ->whereIn('type', ['image', 'video'])->name('listings');
        Route::get('status/{status}', [DashboardController::class, 'status'])
            ->whereIn('status', ['pending', 'approved', 'rejected'])->name('status');

        Route::post('listings/{listing}/approve', [DashboardController::class, 'approve'])->name('listings.approve');
        Route::post('listings/{listing}/reject', [DashboardController::class, 'reject'])->name('listings.reject');
        Route::delete('listings/{listing}', [DashboardController::class, 'deleteListing'])->name('listings.delete');

        Route::get('users', [DashboardController::class, 'users'])->name('users');
        Route::delete('users/{user}', [DashboardController::class, 'deleteUser'])->name('users.delete');

        Route::get('packages', [DashboardController::class, 'packages'])->name('packages');
        Route::post('packages', [DashboardController::class, 'storePackage'])->name('packages.store');
        Route::delete('packages/{package}', [DashboardController::class, 'deletePackage'])->name('packages.delete');

        Route::get('payments', [DashboardController::class, 'payments'])->name('payments');
    });
});
