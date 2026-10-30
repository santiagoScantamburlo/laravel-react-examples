import { Head, usePoll } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { Button } from '@/components/ui/button';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

type Props = ExamplePageProps & {
    ticker: { value: number; at: string };
    notesCount: number;
};

export default function Polling({ ticker, notesCount, sources }: Props) {
    // `only` keeps each poll light: notesCount is not requested.
    const { start, stop, polling } = usePoll(
        2000,
        { only: ['ticker'] },
        { autoStart: true, background: 'pause' },
    );

    return (
        <>
            <Head title="Polling" />
            <ExampleSection
                title="Polling"
                description="usePoll recarga props cada N ms. Se pausa solo en pestañas en segundo plano con background: 'pause'."
                sources={sources}
            >
                <Demo title="Ticker (cada 2s)">
                    <p className="text-2xl font-semibold">{ticker.value}</p>
                    <p className="text-sm text-muted-foreground">
                        Actualizado a las {ticker.at} · notas: {notesCount} (no
                        se re-pide)
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={start}
                            disabled={polling}
                        >
                            start
                        </Button>
                        <Button
                            variant="outline"
                            onClick={stop}
                            disabled={!polling}
                        >
                            stop
                        </Button>
                        <span className="text-sm">
                            {polling ? 'polling...' : 'detenido'}
                        </span>
                    </div>
                </Demo>
            </ExampleSection>
        </>
    );
}

Polling.layout = { breadcrumbs: examplesBreadcrumbs('polling') };
