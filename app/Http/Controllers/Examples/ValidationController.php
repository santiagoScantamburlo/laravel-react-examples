<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Http\Requests\Examples\StoreNoteRequest;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ValidationController extends Controller
{
    /**
     * Show the validation, error bags and precognition demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/forms-validation', [
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/ValidationController.php', 'app/Http/Requests/Examples/StoreNoteRequest.php', 'resources/js/pages/examples/forms-validation.tsx'),
        ]);
    }

    /**
     * Validate into a named error bag; nothing is persisted.
     */
    public function storeBag(Request $request, string $bag): RedirectResponse
    {
        $request->validateWithBag($bag, [
            'title' => $bag === 'formA' ? ['required', 'max:255'] : ['required', 'min:10'],
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => "Bag {$bag} valid."]);

        return Inertia::back();
    }

    /**
     * Persist a note. Wrapped by HandlePrecognitiveRequests, so a request with
     * the `Precognition` header only validates and never reaches this body.
     */
    public function storePrecognitive(StoreNoteRequest $request): RedirectResponse
    {
        Note::create([...$request->validated(), 'published_at' => now()]);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Note created.')]);

        return to_route('examples.forms-validation');
    }
}
