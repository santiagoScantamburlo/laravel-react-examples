import { Head } from '@inertiajs/react';
import { useState } from 'react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Input } from '@/components/ui/input';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function HeadAndTitles({ sources }: ExamplePageProps) {
    const [title, setTitle] = useState('Título dinámico');

    return (
        <>
            <Head title={title}>
                <meta
                    name="description"
                    content="Meta description declarada desde la página"
                />
            </Head>
            <ExampleSection
                title="Head y títulos"
                description="<Head> actualiza <title> y meta tags. El callback `title` de createInertiaApp agrega el sufijo con el nombre de la app."
                sources={sources}
            >
                <Demo title="Título de la pestaña">
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <p className="text-sm text-muted-foreground">
                        Mirá la pestaña del navegador: se actualiza mientras
                        escribís.
                    </p>
                </Demo>
            </ExampleSection>
        </>
    );
}

HeadAndTitles.layout = { breadcrumbs: examplesBreadcrumbs('head-and-titles') };
