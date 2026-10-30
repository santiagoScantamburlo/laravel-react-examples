<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\Request;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;

class PrefetchingController extends Controller
{
    /**
     * Show the prefetching demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/prefetching', [
            'notes' => Note::query()->orderBy('id')->limit(8)->get(['id', 'title', 'category']),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/PrefetchingController.php', 'resources/js/pages/examples/prefetching.tsx', 'resources/js/pages/examples/note-detail.tsx'),
        ]);
    }

    /**
     * Show a note. `?slow=1` delays the response so prefetching is noticeable.
     */
    public function detail(Request $request, Note $note): Response
    {
        if ($request->boolean('slow')) {
            Sleep::for(800)->milliseconds();
        }

        return Inertia::render('examples/note-detail', ['note' => $note]);
    }
}
