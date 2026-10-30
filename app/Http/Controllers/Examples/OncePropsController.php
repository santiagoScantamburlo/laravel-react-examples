<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class OncePropsController extends Controller
{
    /**
     * Show the once props demo.
     */
    public function show(): Response
    {
        Inertia::shareOnce('onceShared', fn (): array => ['computedAt' => now()->format('H:i:s')])
            ->until(now()->addMinutes(10));

        return Inertia::render('examples/once-props', [
            'categories' => Inertia::once(fn () => Note::query()->distinct()->pluck('category'))
                ->as('example-categories')
                ->until(now()->addMinutes(5)),
            'generatedAt' => now()->format('H:i:s'),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/OncePropsController.php', 'resources/js/pages/examples/once-props.tsx'),
        ]);
    }
}
