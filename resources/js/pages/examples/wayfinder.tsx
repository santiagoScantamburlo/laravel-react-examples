import { Head } from '@inertiajs/react';
import LinksController from '@/actions/App/Http/Controllers/Examples/LinksController';
import PrefetchingController from '@/actions/App/Http/Controllers/Examples/PrefetchingController';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import { edit } from '@/routes/profile';
import type { ExamplePageProps } from '@/types/examples';

export default function Wayfinder({ sources }: ExamplePageProps) {
    const samples = {
        'LinksController.show()': LinksController.show(),
        'LinksController.show.url({ query: { a: 1 } })':
            LinksController.show.url({ query: { a: 1 } }),
        'LinksController.action.post()': LinksController.action.post(),
        'PrefetchingController.detail({ note: 5 })':
            PrefetchingController.detail({ note: 5 }),
        'ProfileController.update.form()': ProfileController.update.form(),
        "edit() from '@/routes/profile'": edit(),
    };

    return (
        <>
            <Head title="Wayfinder" />
            <ExampleSection
                title="Wayfinder"
                description="Funciones TypeScript generadas desde las rutas de Laravel: @/actions (por controlador) y @/routes (por nombre). `.form()` sirve directo para <Form>."
                sources={sources}
            >
                <Demo title="Qué devuelve cada llamada">
                    <pre className="text-xs">
                        {JSON.stringify(samples, null, 2)}
                    </pre>
                    <p className="text-sm text-muted-foreground">
                        Regenerá los archivos con `php artisan
                        wayfinder:generate` (el plugin de Vite lo hace en dev).
                    </p>
                </Demo>
            </ExampleSection>
        </>
    );
}

Wayfinder.layout = { breadcrumbs: examplesBreadcrumbs('wayfinder') };
