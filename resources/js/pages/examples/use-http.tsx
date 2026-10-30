import { Head, useHttp } from '@inertiajs/react';
import UseHttpController from '@/actions/App/Http/Controllers/Examples/UseHttpController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

type EchoResponse = {
    echo: string;
    receivedAt: string;
    viaInterceptor: string | null;
};

export default function UseHttp({ sources }: ExamplePageProps) {
    const form = useHttp<{ message: string }, EchoResponse>({ message: '' });

    const send = () => {
        form.post(UseHttpController.echo.url()).catch(() => undefined);
    };

    return (
        <>
            <Head title="useHttp" />
            <ExampleSection
                title="useHttp"
                description="Requests a endpoints JSON sin navegar ni reemplazar la página, con el mismo estado de formulario (errors, processing)."
                sources={sources}
            >
                <Demo title="Eco invertido">
                    <div className="flex gap-2">
                        <Input
                            value={form.data.message}
                            onChange={(e) =>
                                form.setData('message', e.target.value)
                            }
                            placeholder="Escribí algo (mín. 3)"
                        />
                        <Button onClick={send} disabled={form.processing}>
                            Enviar
                        </Button>
                    </div>
                    <InputError message={form.errors.message} />
                    <pre className="text-xs">
                        response = {JSON.stringify(form.response, null, 2)}
                    </pre>
                </Demo>
            </ExampleSection>
        </>
    );
}

UseHttp.layout = { breadcrumbs: examplesBreadcrumbs('use-http') };
