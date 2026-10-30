import { Head, Link } from '@inertiajs/react';
import ExamplesController from '@/actions/App/Http/Controllers/Examples/ExamplesController';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { NoteItem } from '@/types/examples';

export default function NoteDetail({ note }: { note: NoteItem }) {
    return (
        <>
            <Head title={note.title} />
            <div className="space-y-3">
                <h2 className="text-xl font-semibold">{note.title}</h2>
                <p className="text-sm text-muted-foreground">{note.category}</p>
                <p className="text-sm">{note.body}</p>
                <Link
                    href={ExamplesController.index()}
                    className="text-sm underline"
                >
                    Volver al índice
                </Link>
            </div>
        </>
    );
}

NoteDetail.layout = { breadcrumbs: examplesBreadcrumbs('note-detail') };
