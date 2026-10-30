import { Head, router } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    feed: NoteItem[];
    currentPage: number;
    hasMore: boolean;
    recent: { id: string; label: string }[];
    tally: { pages: Record<string, number> };
};

export default function MergeProps({
    feed,
    currentPage,
    hasMore,
    recent,
    tally,
    sources,
}: Props) {
    return (
        <>
            <Head title="Merge props" />
            <ExampleSection
                title="Merge props"
                description="Inertia::merge agrega al valor existente en vez de reemplazarlo: append con matchOn, prepend y deepMerge."
                sources={sources}
            >
                <Demo title="Append con matchOn('id')">
                    <ul className="list-disc pl-5 text-sm">
                        {feed.map((note) => (
                            <li key={note.id}>
                                #{note.id} {note.title}
                            </li>
                        ))}
                    </ul>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            disabled={!hasMore}
                            onClick={() =>
                                router.reload({
                                    data: { page: currentPage + 1 },
                                    only: [
                                        'feed',
                                        'currentPage',
                                        'hasMore',
                                        'tally',
                                    ],
                                })
                            }
                        >
                            Cargar página {currentPage + 1}
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.reload({
                                    data: { page: 1 },
                                    only: [
                                        'feed',
                                        'currentPage',
                                        'hasMore',
                                        'tally',
                                    ],
                                    reset: ['feed', 'tally'],
                                })
                            }
                        >
                            Reset
                        </Button>
                    </div>
                </Demo>

                <Demo title="Prepend">
                    <Button
                        variant="outline"
                        onClick={() => router.reload({ only: ['recent'] })}
                    >
                        Agregar evento arriba
                    </Button>
                    <ul className="list-disc pl-5 text-sm">
                        {recent.map((event) => (
                            <li key={event.id}>{event.label}</li>
                        ))}
                    </ul>
                </Demo>

                <Demo title="deepMerge">
                    <pre className="text-xs">
                        {JSON.stringify(tally, null, 2)}
                    </pre>
                </Demo>
            </ExampleSection>
        </>
    );
}

MergeProps.layout = { breadcrumbs: examplesBreadcrumbs('merge-props') };
