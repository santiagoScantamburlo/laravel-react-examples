<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Support\SourceFiles;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class ErrorHandlingController extends Controller
{
    /**
     * Show the error handling demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/error-handling', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Providers/AppServiceProvider.php', 'app/Http/Controllers/Examples/ErrorHandlingController.php', 'resources/js/pages/errors/show.tsx', 'resources/js/pages/examples/error-handling.tsx'),
        ]);
    }

    /**
     * Throw an unhandled exception (HTTP 500).
     */
    public function boom(): never
    {
        throw new RuntimeException('Example exception thrown on purpose.');
    }

    /**
     * Abort with a 404.
     */
    public function missing(): never
    {
        abort(404);
    }

    /**
     * Abort with a 419 (expired page / CSRF mismatch).
     */
    public function expired(): never
    {
        abort(419);
    }

    /**
     * Redirect to an external URL (409 + X-Inertia-Location for Inertia visits).
     */
    public function external(): SymfonyResponse
    {
        return Inertia::location('https://inertiajs.com');
    }
}
