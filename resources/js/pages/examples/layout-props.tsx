import { Head, resetLayoutProps, setLayoutProps } from '@inertiajs/react';
import ExamplesController from '@/actions/App/Http/Controllers/Examples/ExamplesController';
import LayoutPropsController from '@/actions/App/Http/Controllers/Examples/LayoutPropsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function LayoutPropsExample({ sources }: ExamplePageProps) {
    return (
        <>
            <Head title="Layout props" />
            <ExampleSection
                title="Layout props"
                description="Los props del layout (acá, breadcrumbs) se definen estáticamente en Page.layout y se cambian en runtime con setLayoutProps."
                sources={sources}
            >
                <Demo title="setLayoutProps / resetLayoutProps">
                    <p className="text-sm">
                        Mirá el breadcrumb de arriba mientras apretás los
                        botones.
                    </p>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() =>
                                setLayoutProps({
                                    breadcrumbs: [
                                        {
                                            title: 'Inertia examples',
                                            href: ExamplesController.index(),
                                        },
                                        {
                                            title: 'Cambiado dinámicamente',
                                            href: LayoutPropsController.show(),
                                        },
                                    ],
                                })
                            }
                        >
                            setLayoutProps
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => resetLayoutProps()}
                        >
                            resetLayoutProps
                        </Button>
                    </div>
                </Demo>
            </ExampleSection>
        </>
    );
}

LayoutPropsExample.layout = {
    breadcrumbs: examplesBreadcrumbs('layout-props'),
};
