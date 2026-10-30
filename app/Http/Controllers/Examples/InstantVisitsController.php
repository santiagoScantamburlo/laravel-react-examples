<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class InstantVisitsController extends Controller
{
    /**
     * Show the instant visits demo; links open the prefetching detail route.
     */
    public function show(): Response
    {
        return Inertia::render('examples/instant-visits', [
            'notes' => Note::query()->orderBy('id')->limit(8)->get(['id', 'title', 'category', 'body']),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/InstantVisitsController.php', 'resources/js/pages/examples/instant-visits.tsx', 'resources/js/pages/examples/note-detail.tsx'),
        ]);
    }
}
