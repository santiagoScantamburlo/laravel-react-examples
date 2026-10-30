<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MergePropsController extends Controller
{
    private const PER_PAGE = 5;

    /**
     * Show the merge props demo: append with matchOn, prepend and deep merge.
     */
    public function show(Request $request): Response
    {
        $page = max(1, $request->integer('page', 1));

        return Inertia::render('examples/merge-props', [
            'feed' => Inertia::merge(fn () => Note::query()->orderBy('id')->forPage($page, self::PER_PAGE)->get(['id', 'title', 'category']))->matchOn('id'),
            'currentPage' => $page,
            'hasMore' => Note::count() > $page * self::PER_PAGE,
            'recent' => Inertia::merge(fn (): array => [['id' => (string) Str::uuid(), 'label' => now()->format('H:i:s')]])->prepend(),
            'tally' => Inertia::deepMerge(fn (): array => ['pages' => ["page{$page}" => self::PER_PAGE]]),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/MergePropsController.php', 'resources/js/pages/examples/merge-props.tsx'),
        ]);
    }
}
