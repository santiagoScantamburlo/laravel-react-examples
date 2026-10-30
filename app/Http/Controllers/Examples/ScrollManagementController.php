<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ScrollManagementController extends Controller
{
    /**
     * Show a long page to experiment with scroll preservation.
     */
    public function show(): Response
    {
        return Inertia::render('examples/scroll-management', [
            'notes' => Note::query()->orderBy('id')->limit(30)->get(['id', 'title']),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/ScrollManagementController.php', 'resources/js/pages/examples/scroll-management.tsx'),
        ]);
    }

    /**
     * Redirect back after a POST so `preserveScroll` can be compared.
     */
    public function touch(): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'info', 'message' => 'Touched at '.now()->format('H:i:s')]);

        return Inertia::back();
    }

    /**
     * Redirect while keeping the URL fragment of the original request.
     */
    public function fragment(): RedirectResponse
    {
        Inertia::preserveFragment();

        return to_route('examples.scroll-management');
    }
}
