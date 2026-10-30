import { Head, Link } from '@inertiajs/react';
import ScrollManagementController from '@/actions/App/Http/Controllers/Examples/ScrollManagementController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: NoteItem[] };

export default function ScrollManagement({ notes, sources }: Props) {
    return (
        <>
            <Head title="Scroll" />
            <ExampleSection
                title="Scroll"
                description="Inertia resetea el scroll en cada visita. preserveScroll lo conserva; los contenedores con scroll-region se restauran al navegar."
                sources={sources}
            >
                <Demo title="preserveScroll (scrolleá la página antes de clickear)">
                    <div className="flex flex-wrap gap-3 text-sm">
                        <Link
                            href={ScrollManagementController.touch.post()}
                            as="button"
                            className="rounded-md border px-3 py-1.5"
                        >
                            POST sin preserveScroll
                        </Link>
                        <Link
                            href={ScrollManagementController.touch.post()}
                            as="button"
                            preserveScroll
                            className="rounded-md border px-3 py-1.5"
                        >
                            POST con preserveScroll
                        </Link>
                    </div>
                </Demo>

                <Demo title="Scroll region propia">
                    <div
                        scroll-region=""
                        className="h-40 overflow-y-auto rounded-md border p-2 text-sm"
                    >
                        {notes.map((note) => (
                            <p key={note.id}>
                                #{note.id} {note.title}
                            </p>
                        ))}
                    </div>
                </Demo>

                <Demo title="Inertia::preserveFragment()">
                    <Link
                        href={`${ScrollManagementController.fragment.url()}#bottom`}
                        className="text-sm underline"
                    >
                        Redirect que conserva #bottom
                    </Link>
                </Demo>

                <div className="h-96 rounded-md bg-muted/40 p-3 text-sm">
                    Espacio para scrollear
                </div>
                <div id="bottom" className="rounded-md bg-muted p-3 text-sm">
                    Ancla #bottom
                </div>
            </ExampleSection>
        </>
    );
}

ScrollManagement.layout = {
    breadcrumbs: examplesBreadcrumbs('scroll-management'),
};
