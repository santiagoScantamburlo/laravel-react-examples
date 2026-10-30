import { Head, WhenMounted } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function Ssr({ sources }: ExamplePageProps) {
    return (
        <>
            <Head title="SSR" />
            <ExampleSection
                title="Server side rendering"
                description="Con @inertiajs/vite el SSR funciona en dev sin un servidor Node aparte y se autodetecta resources/js/ssr.tsx → app.tsx. Para producción: npm run build:ssr."
                sources={sources}
            >
                <Demo title="Código solo de cliente con <WhenMounted>">
                    <WhenMounted
                        fallback={
                            <p className="text-sm">
                                Renderizado en el servidor (sin window).
                            </p>
                        }
                    >
                        {() => (
                            <p className="text-sm">
                                Renderizado en el cliente: ventana de{' '}
                                {window.innerWidth}px de ancho.
                            </p>
                        )}
                    </WhenMounted>
                </Demo>
            </ExampleSection>
        </>
    );
}

Ssr.layout = { breadcrumbs: examplesBreadcrumbs('ssr') };
