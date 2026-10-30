<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Http\Requests\Examples\StoreNoteRequest;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class FormsController extends Controller
{
    /**
     * Show the <Form> component demo.
     */
    public function component(): Response
    {
        return $this->page('forms-component', SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/FormsController.php', 'app/Http/Requests/Examples/StoreNoteRequest.php', 'resources/js/pages/examples/forms-component.tsx'));
    }

    /**
     * Store a note from the <Form> component demo.
     */
    public function storeComponent(StoreNoteRequest $request): RedirectResponse
    {
        return $this->persist($request, 'examples.forms-component');
    }

    /**
     * Show the useForm hook demo.
     */
    public function useForm(): Response
    {
        return $this->page('forms-use-form', SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/FormsController.php', 'app/Http/Requests/Examples/StoreNoteRequest.php', 'resources/js/pages/examples/forms-use-form.tsx'));
    }

    /**
     * Store a note from the useForm demo.
     */
    public function storeUseForm(StoreNoteRequest $request): RedirectResponse
    {
        return $this->persist($request, 'examples.forms-use-form');
    }

    private function page(string $slug, SourceFiles $sources): Response
    {
        return Inertia::render("examples/{$slug}", [
            'notes' => Note::query()->latest('id')->limit(5)->get(['id', 'title', 'category']),
            'sources' => $sources,
        ]);
    }

    private function persist(StoreNoteRequest $request, string $route): RedirectResponse
    {
        Note::create([...$request->validated(), 'published_at' => now()]);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Note created.')]);

        return to_route($route);
    }
}
