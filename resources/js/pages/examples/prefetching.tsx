import { Head, Link, router, usePrefetch } from '@inertiajs/react';
import LinksController from '@/actions/App/Http/Controllers/Examples/LinksController';
import PrefetchingController from '@/actions/App/Http/Controllers/Examples/PrefetchingController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: NoteItem[] };

const slowDetail = (id: number) =>
    PrefetchingController.detail({ note: id }, { query: { slow: 1 } });

export default function Prefetching({ notes, sources }: Props) {
    const { isPrefetched, lastUpdatedAt } = usePrefetch();
    const [first, second, third, ...rest] = notes;

    return (
        <>
            <Head title="Prefetching" />
            <ExampleSection
                title="Prefetching"
                description="Cargá la página destino antes del click. El detalle responde en 800ms, así que se nota la diferencia."
                sources={sources}
            >
                <Demo title="Estrategias de prefetch">
                    <ul className="space-y-2 text-sm">
                        {first && (
                            <li>
                                <Link
                                    href={slowDetail(first.id)}
                                    prefetch="hover"
                                    cacheFor="30s"
                                    cacheTags="notes"
                                    className="underline"
                                >
                                    hover (30s, tag notes): {first.title}
                                </Link>
                            </li>
                        )}
                        {second && (
                            <li>
                                <Link
                                    href={slowDetail(second.id)}
                                    prefetch="click"
                                    className="underline"
                                >
                                    click (empieza en mousedown): {second.title}
                                </Link>
                            </li>
                        )}
                        {third && (
                            <li>
                                <Link
                                    href={slowDetail(third.id)}
                                    prefetch="mount"
                                    cacheFor={60000}
                                    cacheTags="notes"
                                    className="underline"
                                >
                                    mount (al renderizar): {third.title}
                                </Link>
                            </li>
                        )}
                        {rest.slice(0, 2).map((note) => (
                            <li key={note.id}>
                                <Link
                                    href={slowDetail(note.id)}
                                    className="underline"
                                >
                                    sin prefetch: {note.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Demo>

                <Demo title="router.prefetch / flush">
                    <div className="flex flex-wrap gap-2">
                        {first && (
                            <Button
                                variant="outline"
                                onClick={() =>
                                    router.prefetch(slowDetail(first.id))
                                }
                            >
                                router.prefetch (nota 1)
                            </Button>
                        )}
                        <Button
                            variant="outline"
                            onClick={() => router.flushByCacheTags('notes')}
                        >
                            flushByCacheTags('notes')
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => router.flushAll()}
                        >
                            flushAll()
                        </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        usePrefetch: esta página{' '}
                        {isPrefetched
                            ? 'se cargó desde el prefetch'
                            : 'no estaba en caché'}
                        {lastUpdatedAt ? ` (${lastUpdatedAt})` : ''}.
                    </p>
                </Demo>

                <Demo title="invalidateCacheTags (evitar caché obsoleta tras un POST)">
                    <p className="text-sm text-muted-foreground">
                        Prefetcheá la nota 1 (hover o el botón de arriba), hacé
                        este POST y volvé a pasar el mouse: el POST vació las
                        entradas con tag <code>notes</code> y se vuelve a pedir
                        al servidor.
                    </p>
                    <Button
                        variant="outline"
                        onClick={() =>
                            router.post(
                                LinksController.action.url(),
                                { source: 'prefetching' },
                                {
                                    preserveScroll: true,
                                    invalidateCacheTags: ['notes'],
                                },
                            )
                        }
                    >
                        POST + invalidateCacheTags: ['notes']
                    </Button>
                </Demo>
            </ExampleSection>
        </>
    );
}

Prefetching.layout = { breadcrumbs: examplesBreadcrumbs('prefetching') };
