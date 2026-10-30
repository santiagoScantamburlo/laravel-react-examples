<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class PollingController extends Controller
{
    /**
     * Show the polling demo; `ticker` changes on every request.
     */
    public function show(): Response
    {
        return Inertia::render('examples/polling', [
            'ticker' => fn (): array => ['value' => random_int(1, 100), 'at' => now()->format('H:i:s')],
            'notesCount' => fn (): int => Note::count(),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/PollingController.php', 'resources/js/pages/examples/polling.tsx'),
        ]);
    }
}
