import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import LinksController from '@/actions/App/Http/Controllers/Examples/LinksController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & {
    items: NoteItem[];
    received: { query: Record<string, string>; handledAt: string };
};

export default function LinksAndVisits({ items, received, sources }: Props) {
    const [eventLog, setEventLog] = useState<string[]>([]);

    useEffect(() => {
        const push = (message: string) =>
            setEventLog((log) => [message, ...log].slice(0, 8));

        const removers = [
            router.on('start', (event) =>
                push(
                    `start ${event.detail.visit.method.toUpperCase()} ${event.detail.visit.url.pathname}`,
                ),
            ),
            router.on('finish', () => push('finish')),
            router.on('navigate', (event) =>
                push(`navigate ${event.detail.page.url}`),
            ),
        ];

        return () => removers.forEach((remove) => remove());
    }, []);

    return (
        <>
            <Head title="Links y visitas" />
            <ExampleSection
                title="Links y visitas"
                description="El componente Link y el router: métodos HTTP, data, headers, replace, preserveState/Scroll, only, async y cancelación."
                sources={sources}
            >
                <Demo title="Componente <Link>">
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={LinksController.show()}>
                                GET simple
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link
                                href={LinksController.show.url({
                                    query: { tab: 'b' },
                                })}
                                preserveScroll
                                preserveState
                                only={['received']}
                            >
                                only + preserveState + preserveScroll
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link
                                href={LinksController.show.url({
                                    query: { replace: 1 },
                                })}
                                replace
                            >
                                replace (sin entrada de historial)
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link
                                href={LinksController.show.url({
                                    query: { async: 1 },
                                })}
                                async
                                viewTransition
                            >
                                async + viewTransition
                            </Link>
                        </Button>
                        <Link
                            href={LinksController.action.post()}
                            data={{ hello: 'world' }}
                            headers={{ 'X-Demo': '1' }}
                            as="button"
                            className="rounded-md border px-3 py-1.5 text-sm"
                        >
                            POST con data + headers
                        </Link>
                        <Link
                            href={LinksController.action.put()}
                            data={{ id: 1 }}
                            as="button"
                            className="rounded-md border px-3 py-1.5 text-sm"
                        >
                            PUT (303)
                        </Link>
                        <Link
                            href={LinksController.action.delete()}
                            as="button"
                            className="rounded-md border px-3 py-1.5 text-sm"
                        >
                            DELETE (303)
                        </Link>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Respuesta del servidor:{' '}
                        <code>{JSON.stringify(received)}</code>
                    </p>
                    <ul className="list-disc pl-5 text-sm">
                        {items.map((item) => (
                            <li key={item.id}>{item.title}</li>
                        ))}
                    </ul>
                </Demo>

                <Demo title="router.visit / get / post">
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.visit(LinksController.show(), {
                                    method: 'get',
                                    data: { from: 'visit' },
                                    preserveScroll: true,
                                })
                            }
                        >
                            router.visit
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.post(
                                    LinksController.action.url(),
                                    { from: 'router.post' },
                                    { showProgress: false },
                                )
                            }
                        >
                            router.post sin barra de progreso
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.get(
                                    LinksController.show.url({
                                        query: { slow: 1 },
                                    }),
                                )
                            }
                        >
                            Visita lenta (2s)
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={() => router.cancelAll()}
                        >
                            router.cancelAll()
                        </Button>
                    </div>
                </Demo>

                <Demo title="Eventos globales (router.on)">
                    <ul className="font-mono text-xs">
                        {eventLog.length === 0 && <li>Sin eventos todavía.</li>}
                        {eventLog.map((line, index) => (
                            <li key={`${line}-${index}`}>{line}</li>
                        ))}
                    </ul>
                </Demo>
            </ExampleSection>
        </>
    );
}

LinksAndVisits.layout = {
    breadcrumbs: examplesBreadcrumbs('links-and-visits'),
};
