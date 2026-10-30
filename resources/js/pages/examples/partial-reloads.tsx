import { Head, Link, router, WhenVisible } from '@inertiajs/react';
import PartialReloadsController from '@/actions/App/Http/Controllers/Examples/PartialReloadsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    stats: { total: number; generatedAt: string };
    notesStamp: string;
    notes: NoteItem[];
    report?: { byCategory: Record<string, number>; generatedAt: string };
    related?: NoteItem[];
};

export default function PartialReloads({
    stats,
    notesStamp,
    notes,
    report,
    related,
    sources,
}: Props) {
    return (
        <>
            <Head title="Partial reloads" />
            <ExampleSection
                title="Partial reloads"
                description="Pedí solo las props que necesitás: only, except, reset, Inertia::optional y WhenVisible."
                sources={sources}
            >
                <Demo title="only / except / Link only">
                    <p className="text-sm">
                        stats: <code>{JSON.stringify(stats)}</code>
                    </p>
                    <p className="text-sm">
                        notes cargadas a las <code>{notesStamp}</code> (
                        {notes.length} notas)
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={() => router.reload({ only: ['stats'] })}
                        >
                            Refrescar solo stats
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => router.reload({ except: ['notes'] })}
                        >
                            Refrescar todo menos notes
                        </Button>
                        <Button asChild variant="outline">
                            <Link
                                href={PartialReloadsController.show()}
                                only={['stats']}
                                preserveScroll
                            >
                                Link con only
                            </Link>
                        </Button>
                    </div>
                </Demo>

                <Demo title="Inertia::optional (no viaja en la carga inicial)">
                    <Button
                        variant="outline"
                        onClick={() => router.reload({ only: ['report'] })}
                    >
                        Cargar reporte
                    </Button>
                    <pre className="text-xs">
                        {report
                            ? JSON.stringify(report, null, 2)
                            : 'report no cargado'}
                    </pre>
                </Demo>

                <Demo title="WhenVisible (se pide al hacer scroll)">
                    <div className="h-64 rounded-md bg-muted/40 p-3 text-sm">
                        Seguí scrolleando hacia abajo...
                    </div>
                    <WhenVisible
                        data="related"
                        fallback={<Skeleton className="h-16 w-full" />}
                    >
                        <ul className="list-disc pl-5 text-sm">
                            {related?.map((note) => (
                                <li key={note.id}>{note.title}</li>
                            ))}
                        </ul>
                    </WhenVisible>
                </Demo>
            </ExampleSection>
        </>
    );
}

PartialReloads.layout = { breadcrumbs: examplesBreadcrumbs('partial-reloads') };
