import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import OncePropsController from '@/actions/App/Http/Controllers/Examples/OncePropsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

type Props = ExamplePageProps & {
    categories: string[];
    generatedAt: string;
};

export default function OnceProps({ categories, generatedAt, sources }: Props) {
    const page = usePage<{ onceShared?: { computedAt: string } }>();
    const [visits, setVisits] = useState(0);

    return (
        <>
            <Head title="Once props" />
            <ExampleSection
                title="Once props"
                description="Inertia::once y shareOnce: el valor se calcula y viaja una sola vez; el cliente lo recuerda y se lo pide a sí mismo en visitas siguientes."
                sources={sources}
            >
                <Demo title="Visitas a la misma página">
                    <p className="text-sm">
                        generatedAt (cambia en cada request):{' '}
                        <code>{generatedAt}</code>
                    </p>
                    <p className="text-sm">
                        categories (once, `example-categories`):{' '}
                        {categories.join(', ')}
                    </p>
                    <p className="text-sm">
                        onceShared.computedAt:{' '}
                        <code>{page.props.onceShared?.computedAt}</code>
                    </p>
                    <Button asChild variant="outline">
                        <Link
                            href={OncePropsController.show.url({
                                query: { visit: visits + 1 },
                            })}
                            onClick={() => setVisits((n) => n + 1)}
                        >
                            Visitar de nuevo (visitas: {visits})
                        </Link>
                    </Button>
                    <p className="text-sm text-muted-foreground">
                        Abrí la pestaña Network: desde la segunda visita el
                        servidor ya no recalcula `categories` ni `onceShared`, y
                        `generatedAt` sí cambia.
                    </p>
                    <pre className="text-xs">
                        page.onceProps ={' '}
                        {JSON.stringify(page.onceProps, null, 2)}
                    </pre>
                </Demo>
            </ExampleSection>
        </>
    );
}

OnceProps.layout = { breadcrumbs: examplesBreadcrumbs('once-props') };
