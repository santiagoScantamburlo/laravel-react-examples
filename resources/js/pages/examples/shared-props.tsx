import { Head, router, usePage } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    totalNotes: number;
    publishedNotes: number;
    renderedComponent: string;
    alwaysStamp: string;
    heavy?: NoteItem[];
    sharedFromController: string;
};

export default function SharedProps({
    totalNotes,
    publishedNotes,
    renderedComponent,
    alwaysStamp,
    heavy,
    sharedFromController,
    sources,
}: Props) {
    // name, auth and sidebarOpen are typed by resources/js/types/global.d.ts.
    const { name, auth, sidebarOpen } = usePage().props;

    return (
        <>
            <Head title="Props compartidas" />
            <ExampleSection
                title="Props compartidas"
                description="HandleInertiaRequests::share viaja en toda respuesta; Inertia::share, always, optional y ProvidesInertiaProperties completan el cuadro."
                sources={sources}
            >
                <Demo title="Compartidas globalmente (HandleInertiaRequests)">
                    <pre className="text-xs">
                        {JSON.stringify(
                            { name, user: auth.user.name, sidebarOpen },
                            null,
                            2,
                        )}
                    </pre>
                </Demo>

                <Demo title="Compartida solo desde este controlador (Inertia::share)">
                    <p className="text-sm">{sharedFromController}</p>
                </Demo>

                <Demo title="ProvidesInertiaProperties (new ExampleStats)">
                    <pre className="text-xs">
                        {JSON.stringify(
                            { totalNotes, publishedNotes, renderedComponent },
                            null,
                            2,
                        )}
                    </pre>
                </Demo>

                <Demo title="Inertia::always y Inertia::optional">
                    <p className="text-sm">
                        always: <code>{alwaysStamp}</code> (sobrevive a
                        cualquier `only`)
                    </p>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() => router.reload({ only: ['heavy'] })}
                        >
                            Pedir `heavy` (optional)
                        </Button>
                    </div>
                    <p className="text-sm">
                        heavy:{' '}
                        {heavy
                            ? heavy.map((n) => n.title).join(' | ')
                            : 'no cargada'}
                    </p>
                </Demo>
            </ExampleSection>
        </>
    );
}

SharedProps.layout = { breadcrumbs: examplesBreadcrumbs('shared-props') };
