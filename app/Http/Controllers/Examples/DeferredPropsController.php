<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;

class DeferredPropsController extends Controller
{
    /**
     * Show the deferred props demo: one default group, one named group and
     * one group whose callback throws (rescued).
     */
    public function show(): Response
    {
        return Inertia::render('examples/deferred-props', [
            'summary' => Inertia::defer(function (): array {
                Sleep::for(700)->milliseconds();

                return ['total' => Note::count(), 'published' => Note::published()->count()];
            }),
            'topNotes' => Inertia::defer(function () {
                Sleep::for(1200)->milliseconds();

                return Note::query()->orderByDesc('likes_count')->limit(3)->get(['id', 'title', 'likes_count']);
            }, 'notes'),
            'categories' => Inertia::defer(fn () => Note::query()->distinct()->pluck('category'), 'notes'),
            'flaky' => Inertia::defer(
                fn () => throw new RuntimeException('Simulated failure inside a deferred prop'),
                'risky',
                rescue: true,
            ),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/DeferredPropsController.php', 'resources/js/pages/examples/deferred-props.tsx'),
        ]);
    }
}
