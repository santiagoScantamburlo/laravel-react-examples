<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\ExampleStats;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class SharedPropsController extends Controller
{
    /**
     * Show the shared props demo (HandleInertiaRequests::share + per-controller share).
     */
    public function show(): Response
    {
        Inertia::share('sharedFromController', fn (): string => 'Shared only for this controller at '.now()->format('H:i:s'));

        return Inertia::render('examples/shared-props', [
            new ExampleStats,
            'alwaysStamp' => Inertia::always(fn (): string => now()->format('H:i:s')),
            'heavy' => Inertia::optional(fn () => Note::query()->latest('id')->limit(5)->get(['id', 'title'])),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Middleware/HandleInertiaRequests.php', 'app/Support/ExampleStats.php', 'resources/js/types/global.d.ts', 'app/Http/Controllers/Examples/SharedPropsController.php', 'resources/js/pages/examples/shared-props.tsx'),
        ]);
    }
}
