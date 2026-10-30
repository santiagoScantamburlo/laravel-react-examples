<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;

class OptimisticUpdatesController extends Controller
{
    /**
     * Show the optimistic updates demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/optimistic-updates', [
            'notes' => Note::query()->orderBy('id')->limit(6)->get(['id', 'title', 'likes_count']),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/OptimisticUpdatesController.php', 'resources/js/pages/examples/optimistic-updates.tsx'),
        ]);
    }

    /**
     * Like a note. `fail=1` answers with a validation error to trigger the rollback.
     */
    public function like(Request $request, Note $note): RedirectResponse
    {
        Sleep::for(600)->milliseconds();

        if ($request->boolean('fail')) {
            return back()->withErrors(['like' => 'Simulated server failure']);
        }

        $note->increment('likes_count');

        return back();
    }
}
