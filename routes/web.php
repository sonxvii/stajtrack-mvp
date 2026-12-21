<?php

// use App\Http\Controllers\ProfileController;
// use Illuminate\Foundation\Application;
// use Illuminate\Support\Facades\Route;
// use App\Models\Internship;
// use App\Models\Direction;
// use Inertia\Inertia;

use App\Models\Direction;
use App\Models\Internship;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/catalog', function () {
    $internships = Internship::with([
        'company',
        'sector',
        'status',
        'directions',
        'formats',
        'stages',
        'condition',
    ])->latest()->get()->map(function ($item) {
        return [
            'id' => $item->id,
            'notification' => false,
            'status' => $item->status?->name ?? 'Не указан',
            'company' => $item->company?->name ?? 'Компания не указана',
            'name' => $item->title,
            'opens' => $item->opens_at ? \Carbon\Carbon::parse($item->opens_at)->format('d.m.Y') : '—',
            'closes' => $item->closes_at ? \Carbon\Carbon::parse($item->closes_at)->format('d.m.Y') : '—',
            'requirements' => $item->requirements ?? '—',
            'format' => $item->formats->pluck('name')->join(' / ') ?: 'Не указан',
            'formats_list' => $item->formats->pluck('name')->all(),
            'directions_list' => $item->directions->pluck('name')->all(),
            'hours' => $item->hours ? (string) $item->hours : '—',
            'duration' => $item->duration ?? '—',
            'stages_list' => $item->stages->pluck('name')->all(),
            'stages' => $item->stages->pluck('name')->join(' → '),
            'salary' => (bool) $item->condition?->salary,
            'resume' => (bool) $item->condition?->resume_required,
            'cover_letter' => (bool) $item->condition?->cover_letter_required,
        ];
    });

    return Inertia::render('Catalog', [
        'internships' => $internships,
        'positions' => Direction::pluck('name'),
    ]);
});


Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/catalog', function () {
    $internships = Internship::with([
        'company',
        'sector',
        'status',
        'directions',
        'formats',
        'stages',
        'condition',
    ])->latest()->get();

    return Inertia::render('Catalog', [
        'internships' => $internships,
    ]);
});

require __DIR__.'/auth.php';
