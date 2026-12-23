<?php

namespace App\Http\Controllers;

use App\Models\Direction;
use App\Models\Format;
use App\Models\Internship;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class InternshipController extends Controller
{
    public function index(Request $request)
    {
        $query = Internship::with([
            'company',
            'status',
            'condition',
            'directions',
            'formats',
        ]);

        // поиск
        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhereHas('directions', function ($dirQuery) use ($search) {
                      $dirQuery->where('name', 'like', "%{$search}%");
                  });
            });
        }

        // фильтр направлений
        if ($request->filled('direction_id')) {
            $query->whereHas('directions', function ($q) use ($request) {
                $q->where('directions.id', $request->input('direction_id'));
            });
        }

        // формат
        if ($request->filled('format_id')) {
            $query->whereHas('formats', function ($q) use ($request) {
                $q->where('formats.id', $request->input('format_id'));
            });
        }

        // часы
        if ($request->filled('hours')) {
            $hours = (int) $request->input('hours');
            $query->where('hours_min', '<=', $hours)
                  ->where('hours_max', '>=', $hours);
        }

        $internships = $query->latest()->paginate(12)->withQueryString();

        $formats = Format::all();
        $directions = Direction::all();
        $hoursOptions = array(20, 30, 40);

        return view('internships.index', compact(
            'internships',
            'formats',
            'directions',
            'hoursOptions'
        ));
    }

    public function toggleFavorite(Internship $internship)
    {
        Auth::user()->favoriteInternships()->toggle($internship->id);

        return back();
    }
}
