<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class LayoutPropsController extends Controller
{
    /**
     * Show the layout props demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/layout-props', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/LayoutPropsController.php', 'resources/js/layouts/app-layout.tsx', 'resources/js/pages/examples/layout-props.tsx'),
        ]);
    }
}
