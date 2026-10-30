import { Head } from '@inertiajs/react';
import ExampleSection from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function EdgeCases({ sources }: ExamplePageProps) {
    return (
        <>
            <Head title="Edge cases" />
            <ExampleSection
                title="Edge cases"
                description="Catálogo de edge cases detectados (solo documentación, todavía no implementados como ejemplos). El archivo está en docs/inertia-edge-cases.md."
                sources={sources}
                openSources
            >
                <p className="text-sm text-muted-foreground">
                    Cada entrada tiene área, síntoma, causa, versión de la API
                    involucrada, mitigación y estado.
                </p>
            </ExampleSection>
        </>
    );
}

EdgeCases.layout = { breadcrumbs: examplesBreadcrumbs('edge-cases') };
