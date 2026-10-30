import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import ErrorHandlingController from '@/actions/App/Http/Controllers/Examples/ErrorHandlingController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function ErrorHandling({ sources }: ExamplePageProps) {
    const [events, setEvents] = useState<string[]>([]);

    useEffect(() => {
        const push = (message: string) =>
            setEvents((log) => [message, ...log].slice(0, 5));

        const removers = [
            router.on('httpException', (event) =>
                push(`httpException ${event.detail.response.status}`),
            ),
            router.on('networkError', () => push('networkError')),
        ];

        return () => removers.forEach((remove) => remove());
    }, []);

    return (
        <>
            <Head title="Manejo de errores" />
            <ExampleSection
                title="Manejo de errores"
                description="Inertia::handleExceptionsUsing renderiza una página Inertia para 403/404/419/500/503 en lugar de la página de error de Laravel."
                sources={sources}
            >
                <Demo title="Provocar errores">
                    <ul className="list-disc space-y-1 pl-5 text-sm">
                        <li>
                            <Link
                                href={ErrorHandlingController.missing()}
                                className="underline"
                            >
                                404 no encontrado
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ErrorHandlingController.expired()}
                                className="underline"
                            >
                                419 sesión expirada
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ErrorHandlingController.boom()}
                                className="underline"
                            >
                                500 excepción (en modo debug se ve el modal de
                                Laravel)
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ErrorHandlingController.external()}
                                className="underline"
                            >
                                Inertia::location (redirect externo a
                                inertiajs.com)
                            </Link>
                        </li>
                    </ul>
                </Demo>

                <Demo title="Eventos httpException / networkError">
                    <ul className="font-mono text-xs">
                        {events.length === 0 && <li>Sin eventos.</li>}
                        {events.map((line, index) => (
                            <li key={`${line}-${index}`}>{line}</li>
                        ))}
                    </ul>
                </Demo>
            </ExampleSection>
        </>
    );
}

ErrorHandling.layout = { breadcrumbs: examplesBreadcrumbs('error-handling') };
