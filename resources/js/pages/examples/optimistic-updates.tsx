import { Head, router } from '@inertiajs/react';
import OptimisticUpdatesController from '@/actions/App/Http/Controllers/Examples/OptimisticUpdatesController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    notes: (NoteItem & { likes_count: number })[];
};

export default function OptimisticUpdates({ notes, sources }: Props) {
    const like = (id: number, fail = false) => {
        router
            .optimistic<Props>((props) => ({
                notes: props.notes.map((note) =>
                    note.id === id
                        ? { ...note, likes_count: note.likes_count + 1 }
                        : note,
                ),
            }))
            .post(
                OptimisticUpdatesController.like.url(
                    { note: id },
                    fail ? { query: { fail: 1 } } : undefined,
                ),
                {},
                { preserveScroll: true },
            );
    };

    return (
        <>
            <Head title="Optimistic updates" />
            <ExampleSection
                title="Optimistic updates"
                description="La UI cambia al instante y Inertia revierte solo si el servidor falla. El servidor tarda 600ms a propósito."
                sources={sources}
            >
                <Demo title="Likes">
                    <ul className="space-y-2 text-sm">
                        {notes.map((note) => (
                            <li
                                key={note.id}
                                className="flex items-center gap-3"
                            >
                                <span className="flex-1">{note.title}</span>
                                <span className="tabular-nums">
                                    {note.likes_count}
                                </span>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => like(note.id)}
                                >
                                    Like
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => like(note.id, true)}
                                >
                                    Like que falla
                                </Button>
                            </li>
                        ))}
                    </ul>
                </Demo>

                <Demo title="Helpers de props en el cliente (sin request)">
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.appendToProp('notes', {
                                    id: -Math.round(Math.random() * 1000),
                                    title: 'Agregada al final (local)',
                                    category: 'local',
                                    likes_count: 0,
                                })
                            }
                        >
                            appendToProp
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.prependToProp('notes', {
                                    id: -Math.round(Math.random() * 1000),
                                    title: 'Agregada al principio (local)',
                                    category: 'local',
                                    likes_count: 0,
                                })
                            }
                        >
                            prependToProp
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.replaceProp('notes', notes.slice(1))
                            }
                        >
                            replaceProp (quitar la primera)
                        </Button>
                    </div>
                </Demo>
            </ExampleSection>
        </>
    );
}

OptimisticUpdates.layout = {
    breadcrumbs: examplesBreadcrumbs('optimistic-updates'),
};
