import { Deferred, Head } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Skeleton } from '@/components/ui/skeleton';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    summary?: { total: number; published: number };
    topNotes?: NoteItem[];
    categories?: string[];
    flaky?: string;
};

export default function DeferredProps({
    summary,
    topNotes,
    categories,
    flaky,
    sources,
}: Props) {
    return (
        <>
            <Head title="Deferred props" />
            <ExampleSection
                title="Deferred props"
                description="La página se renderiza al instante y las props pesadas llegan después en un request aparte."
                sources={sources}
            >
                <Demo title="Grupo default">
                    <Deferred
                        data="summary"
                        fallback={<Skeleton className="h-6 w-48" />}
                    >
                        <p className="text-sm">
                            {summary?.total} notas, {summary?.published}{' '}
                            publicadas
                        </p>
                    </Deferred>
                </Demo>

                <Demo title="Grupo 'notes' (un solo request para dos props)">
                    <Deferred
                        data={['topNotes', 'categories']}
                        fallback={<Skeleton className="h-16 w-full" />}
                    >
                        <ul className="list-disc pl-5 text-sm">
                            {topNotes?.map((note) => (
                                <li key={note.id}>{note.title}</li>
                            ))}
                        </ul>
                        <p className="text-sm">
                            Categorías: {categories?.join(', ')}
                        </p>
                    </Deferred>
                </Demo>

                <Demo title="Callback que falla + rescue">
                    <Deferred
                        data="flaky"
                        fallback={<Skeleton className="h-6 w-48" />}
                        rescue={
                            <p className="text-sm text-red-600">
                                No se pudo cargar esta prop (rescue).
                            </p>
                        }
                    >
                        <p className="text-sm">{flaky}</p>
                    </Deferred>
                </Demo>
            </ExampleSection>
        </>
    );
}

DeferredProps.layout = { breadcrumbs: examplesBreadcrumbs('deferred-props') };
