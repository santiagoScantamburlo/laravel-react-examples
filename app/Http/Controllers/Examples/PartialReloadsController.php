<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class PartialReloadsController extends Controller
{
    /**
     * Show the partial reloads demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/partial-reloads', [
            'stats' => fn (): array => [
                'total' => Note::count(),
                'generatedAt' => now()->format('H:i:s'),
            ],
            'notesStamp' => fn (): string => now()->format('H:i:s'),
            'notes' => fn () => Note::query()->latest('id')->limit(15)->get(['id', 'title', 'category']),
            'report' => Inertia::optional(fn (): array => [
                'byCategory' => Note::query()->selectRaw('category, count(*) as total')->groupBy('category')->pluck('total', 'category'),
                'generatedAt' => now()->format('H:i:s'),
            ]),
            'related' => Inertia::optional(fn () => Note::query()->inRandomOrder()->limit(3)->get(['id', 'title'])),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/PartialReloadsController.php', 'resources/js/pages/examples/partial-reloads.tsx'),
        ]);
    }
}
