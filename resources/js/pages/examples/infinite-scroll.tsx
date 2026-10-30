import type { InfiniteScrollRef } from '@inertiajs/core';
import { Head, InfiniteScroll } from '@inertiajs/react';
import { useRef, useState } from 'react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: { data: NoteItem[] } };

export default function InfiniteScrollExample({ notes, sources }: Props) {
    const [manual, setManual] = useState(false);
    const [manualAfter, setManualAfter] = useState(0);
    const [autoScroll, setAutoScroll] = useState(false);
    const [preserveUrl, setPreserveUrl] = useState(false);
    const scrollRef = useRef<InfiniteScrollRef>(null);

    return (
        <>
            <Head title="Infinite scroll" />
            <ExampleSection
                title="Infinite scroll"
                description="Inertia::scroll(paginator) + <InfiniteScroll>: la página siguiente se agrega a la lista sin duplicar ítems."
                sources={sources}
            >
                <Demo title="Lista paginada">
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={manual}
                            onChange={(e) => setManual(e.target.checked)}
                        />
                        Modo manual (botón en lugar de scroll)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        manualAfter:
                        <select
                            value={manualAfter}
                            onChange={(e) =>
                                setManualAfter(Number(e.target.value))
                            }
                            className="rounded-md border bg-background px-2 py-1"
                        >
                            <option value={0}>desactivado</option>
                            <option value={2}>2 cargas automáticas</option>
                        </select>
                        (pasa a botón tras N cargas automáticas)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={autoScroll}
                            onChange={(e) => setAutoScroll(e.target.checked)}
                        />
                        autoScroll (se desplaza al ítem nuevo tras cargar)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={preserveUrl}
                            onChange={(e) => setPreserveUrl(e.target.checked)}
                        />
                        preserveUrl (no actualiza ?page= en la URL)
                    </label>
                    <Button
                        variant="outline"
                        onClick={() => scrollRef.current?.fetchNext()}
                    >
                        ref.fetchNext()
                    </Button>
                    <div className="max-h-80 overflow-y-auto rounded-md border">
                        <InfiniteScroll
                            ref={scrollRef}
                            data="notes"
                            manual={manual}
                            manualAfter={manualAfter || undefined}
                            autoScroll={autoScroll}
                            preserveUrl={preserveUrl}
                            loading={
                                <p className="p-3 text-sm text-muted-foreground">
                                    Cargando...
                                </p>
                            }
                            next={({ loading, fetch, hasMore, manualMode }) =>
                                manualMode && hasMore ? (
                                    <Button
                                        variant="outline"
                                        className="m-3"
                                        onClick={fetch}
                                        disabled={loading}
                                    >
                                        Cargar más
                                    </Button>
                                ) : null
                            }
                        >
                            <ul>
                                {notes.data.map((note) => (
                                    <li
                                        key={note.id}
                                        className="border-b p-3 text-sm last:border-b-0"
                                    >
                                        #{note.id} {note.title}
                                    </li>
                                ))}
                            </ul>
                        </InfiniteScroll>
                    </div>
                </Demo>
            </ExampleSection>
        </>
    );
}

InfiniteScrollExample.layout = {
    breadcrumbs: examplesBreadcrumbs('infinite-scroll'),
};
