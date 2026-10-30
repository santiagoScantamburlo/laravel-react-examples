<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Sleep;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class LinksController extends Controller
{
    /**
     * Show the links and manual visits demo. `?slow=1` delays the response so
     * a visit can be cancelled.
     */
    public function show(Request $request): Response
    {
        if ($request->boolean('slow')) {
            Sleep::for(2)->seconds();
        }

        return Inertia::render('examples/links-and-visits', [
            'items' => Note::query()->latest('id')->limit(5)->get(['id', 'title', 'category']),
            'received' => [
                'query' => $request->query(),
                'handledAt' => now()->format('H:i:s'),
            ],
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/LinksController.php', 'resources/js/pages/examples/links-and-visits.tsx'),
        ]);
    }

    /**
     * Accept POST, PUT and DELETE links and go back with a toast.
     */
    public function action(Request $request): RedirectResponse
    {
        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $request->method().' recibido: '.Str::limit((string) json_encode($request->except('_token')), 200),
        ]);

        return Inertia::back();
    }
}
