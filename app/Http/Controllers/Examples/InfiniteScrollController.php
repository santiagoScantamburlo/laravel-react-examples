<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class InfiniteScrollController extends Controller
{
    /**
     * Show the infinite scroll demo backed by a paginator.
     */
    public function show(): Response
    {
        return Inertia::render('examples/infinite-scroll', [
            'notes' => Inertia::scroll(fn () => Note::query()->orderBy('id')->paginate(10, ['id', 'title', 'category'])),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/InfiniteScrollController.php', 'resources/js/pages/examples/infinite-scroll.tsx'),
        ]);
    }
}
