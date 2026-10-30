<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FlashController extends Controller
{
    /**
     * Show the flash data demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/flash-data', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/FlashController.php', 'resources/js/hooks/use-flash-toast.ts', 'resources/js/components/ui/sonner.tsx', 'resources/js/pages/examples/flash-data.tsx'),
        ]);
    }

    /**
     * Flash a toast plus an extra key and go back.
     */
    public function send(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'in:success,info,warning,error'],
            'message' => ['required', 'string', 'max:120'],
        ]);

        Inertia::flash([
            'toast' => $validated,
            'sentAt' => now()->format('H:i:s'),
        ]);

        return Inertia::back();
    }
}
