<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class ExamplesController extends Controller
{
    /**
     * Show the index with a card per Inertia feature.
     */
    public function index(): Response
    {
        return Inertia::render('examples/index', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/ExamplesController.php', 'app/Support/SourceFiles.php', 'resources/js/lib/examples-catalog.ts', 'resources/js/pages/examples/index.tsx', 'resources/js/components/examples/example-section.tsx', 'resources/js/components/examples/source-files.tsx', 'resources/js/layouts/examples/layout.tsx'),
        ]);
    }
}
