<?php

namespace App\Http\Controllers\Examples;

use App\Http\Controllers\Controller;
use App\Http\Requests\Examples\StoreAttachmentRequest;
use App\Models\Note;
use App\Support\SourceFiles;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class UploadsController extends Controller
{
    /**
     * Show the file upload demo.
     */
    public function show(): Response
    {
        return Inertia::render('examples/file-uploads', [
            'uploads' => Note::query()->whereNotNull('attachment_path')->latest('id')->limit(5)->get(['id', 'title', 'attachment_path']),
            'sources' => SourceFiles::make('routes/examples.php', 'app/Http/Controllers/Examples/UploadsController.php', 'app/Http/Requests/Examples/StoreAttachmentRequest.php', 'resources/js/pages/examples/file-uploads.tsx'),
        ]);
    }

    /**
     * Store the uploaded file on the public disk and attach it to a note.
     */
    public function store(StoreAttachmentRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Note::create([
            'title' => $validated['title'],
            'body' => 'Uploaded from the Inertia file upload example.',
            'category' => 'inertia',
            'attachment_path' => $request->file('attachment')?->store('note-attachments', 'public'),
            'published_at' => now(),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('File uploaded.')]);

        return to_route('examples.file-uploads');
    }
}
