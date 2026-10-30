import { Head, Link } from '@inertiajs/react';
import PrefetchingController from '@/actions/App/Http/Controllers/Examples/PrefetchingController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: NoteItem[] };

export default function InstantVisits({ notes, sources }: Props) {
    return (
        <>
            <Head title="Instant visits" />
            <ExampleSection
                title="Instant visits"
                description="Con `instant` Inertia cambia a la página destino de inmediato usando pageProps conocidos, y reemplaza los datos cuando llega la respuesta (800ms)."
                sources={sources}
            >
                <Demo title="Comparación">
                    <ul className="space-y-2 text-sm">
                        {notes.slice(0, 4).map((note) => (
                            <li key={note.id} className="flex gap-4">
                                <Link
                                    href={PrefetchingController.detail(
                                        { note: note.id },
                                        { query: { slow: 1 } },
                                    )}
                                    instant
                                    component="examples/note-detail"
                                    pageProps={{ note }}
                                    className="underline"
                                >
                                    instant: {note.title}
                                </Link>
                                <Link
                                    href={PrefetchingController.detail(
                                        { note: note.id },
                                        { query: { slow: 1 } },
                                    )}
                                    className="text-muted-foreground underline"
                                >
                                    normal
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Demo>
            </ExampleSection>
        </>
    );
}

InstantVisits.layout = { breadcrumbs: examplesBreadcrumbs('instant-visits') };
