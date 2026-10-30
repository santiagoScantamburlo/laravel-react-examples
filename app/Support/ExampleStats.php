<?php

namespace App\Support;

use App\Models\Note;
use Inertia\ProvidesInertiaProperties;
use Inertia\RenderContext;

/**
 * Reusable group of props, spread into a page with `new ExampleStats`.
 */
final class ExampleStats implements ProvidesInertiaProperties
{
    /**
     * @return array<string, mixed>
     */
    public function toInertiaProperties(RenderContext $context): array
    {
        return [
            'totalNotes' => Note::count(),
            'publishedNotes' => Note::published()->count(),
            'renderedComponent' => $context->component,
        ];
    }
}
