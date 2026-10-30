import { Head, Link, router, useForm, useRemember } from '@inertiajs/react';
import { useState } from 'react';
import ExamplesController from '@/actions/App/Http/Controllers/Examples/ExamplesController';
import RememberStateController from '@/actions/App/Http/Controllers/Examples/RememberStateController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function RememberAndHistory({ sources }: ExamplePageProps) {
    const [draft, setDraft] = useRemember('', 'examples-draft');
    const form = useForm('examples-remember-form', { name: '', notes: '' });
    const [restored, setRestored] = useState<string>('(nada)');

    return (
        <>
            <Head title="Remember e historial" />
            <ExampleSection
                title="Remember e historial"
                description="El estado local sobrevive al botón Atrás con useRemember; encryptHistory cifra el historial y clearHistory lo descarta."
                sources={sources}
            >
                <Demo title="useRemember y useForm con clave">
                    <Input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="Borrador recordado"
                    />
                    <Input
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        placeholder="Campo de useForm('clave', ...)"
                    />
                    <p className="text-sm text-muted-foreground">
                        Escribí algo, andá al índice y volvé con el botón Atrás
                        del navegador.
                    </p>
                    <Link
                        href={ExamplesController.index()}
                        className="text-sm underline"
                    >
                        Ir al índice
                    </Link>
                </Demo>

                <Demo title="router.remember / router.restore">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.remember({ draft }, 'manual-key')
                            }
                        >
                            remember
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                setRestored(
                                    JSON.stringify(
                                        router.restore<{ draft: string }>(
                                            'manual-key',
                                        ) ?? null,
                                    ),
                                )
                            }
                        >
                            restore
                        </Button>
                        <code className="text-xs">{restored}</code>
                    </div>
                </Demo>

                <Demo title="Historial cifrado">
                    <p className="text-sm">
                        Esta ruta llama a Inertia::encryptHistory():
                        page.encryptHistory es true.
                    </p>
                    <Link
                        href={RememberStateController.clear.post()}
                        as="button"
                        className="rounded-md border px-3 py-1.5 text-sm"
                    >
                        Inertia::clearHistory()
                    </Link>
                </Demo>
            </ExampleSection>
        </>
    );
}

RememberAndHistory.layout = {
    breadcrumbs: examplesBreadcrumbs('remember-and-history'),
};
