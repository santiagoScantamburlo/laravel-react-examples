<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;

class DocsExamplesController extends Controller
{
    /**
     * Show how <Head>, the title callback and the blade root view fit together.
     */
    public function headAndTitles(): Response
    {
        return $this->page('head-and-titles', SourceFiles::make('routes/examples.php', 'resources/views/app.blade.php', 'resources/js/app.tsx', 'resources/js/pages/examples/head-and-titles.tsx'));
    }

    /**
     * Show how Wayfinder routes and actions are consumed.
     */
    public function wayfinder(): Response
    {
        return $this->page('wayfinder', SourceFiles::make('vite.config.ts', 'resources/js/lib/examples-catalog.ts', 'resources/js/pages/settings/profile.tsx', 'resources/js/pages/examples/wayfinder.tsx'));
    }

    /**
     * Show how SSR is wired in this project.
     */
    public function ssr(): Response
    {
        return $this->page('ssr', SourceFiles::make('config/inertia.php', 'vite.config.ts', 'resources/js/app.tsx', 'resources/js/pages/examples/ssr.tsx'));
    }

    /**
     * Show how Inertia pages are tested.
     */
    public function testing(): Response
    {
        return $this->page('testing', SourceFiles::make('tests/Feature/Examples/NavigationExamplesTest.php', 'tests/Concerns/MakesInertiaRequests.php', 'config/inertia.php', 'resources/js/pages/examples/testing.tsx'));
    }

    /**
     * Show the edge cases catalog.
     */
    public function edgeCases(): Response
    {
        return $this->page('edge-cases', SourceFiles::make('docs/inertia-edge-cases.md', 'resources/js/pages/examples/edge-cases.tsx'));
    }

    private function page(string $slug, SourceFiles $sources): Response
    {
        return Inertia::render("examples/{$slug}", ['sources' => $sources]);
    }
}
