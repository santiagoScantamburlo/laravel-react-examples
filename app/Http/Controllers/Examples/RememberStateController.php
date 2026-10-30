<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class RememberStateController extends Controller
{
    /**
     * Show the remember/history demo with encrypted history enabled.
     */
    public function show(): Response
    {
        Inertia::encryptHistory();

        return Inertia::render('examples/remember-and-history', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/RememberStateController.php', 'resources/js/pages/examples/remember-and-history.tsx'),
        ]);
    }

    /**
     * Ask the client to drop its encrypted history entries (e.g. on logout).
     */
    public function clear(): RedirectResponse
    {
        Inertia::clearHistory();

        return to_route('examples.remember-and-history');
    }
}
