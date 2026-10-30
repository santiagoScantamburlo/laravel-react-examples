<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UseHttpController extends Controller
{
    /**
     * Show the useHttp demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/use-http', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/UseHttpController.php', 'resources/js/lib/http-interceptors.ts', 'resources/js/pages/examples/use-http.tsx'),
        ]);
    }

    /**
     * Plain JSON endpoint (not an Inertia response) used by useHttp.
     */
    public function echo(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'min:3', 'max:100'],
        ]);

        return response()->json([
            'echo' => strrev($validated['message']),
            'receivedAt' => now()->format('H:i:s'),
            'viaInterceptor' => $request->header('X-Example-Client'),
        ]);
    }
}
