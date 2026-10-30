import { Head, Link } from '@inertiajs/react';
import ExampleSection from '@/components/examples/example-section';
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { examplesBreadcrumbs, examplesCatalog } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function ExamplesIndex({ sources }: ExamplePageProps) {
    const groups = Array.from(new Set(examplesCatalog.map((e) => e.group)));

    return (
        <>
            <Head title="Inertia examples" />
            <ExampleSection
                title="Inertia v3 + React + Laravel"
                description="Una sección por característica. Cada ejemplo es funcional y muestra el código real de los archivos que lo componen."
                sources={sources}
            >
                {groups.map((group) => (
                    <section key={group} className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase">
                            {group}
                        </h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {examplesCatalog
                                .filter((entry) => entry.group === group)
                                .map((entry) => (
                                    <Link
                                        key={entry.slug}
                                        href={entry.href}
                                        prefetch
                                    >
                                        <Card className="h-full transition-colors hover:bg-muted/50">
                                            <CardHeader>
                                                <CardTitle className="text-base">
                                                    {entry.title}
                                                </CardTitle>
                                                <CardDescription>
                                                    {entry.description}
                                                </CardDescription>
                                            </CardHeader>
                                        </Card>
                                    </Link>
                                ))}
                        </div>
                    </section>
                ))}
            </ExampleSection>
        </>
    );
}

ExamplesIndex.layout = {
    breadcrumbs: examplesBreadcrumbs('index'),
};
