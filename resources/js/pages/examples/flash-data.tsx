import { Form, Head, router, usePage } from '@inertiajs/react';
import FlashController from '@/actions/App/Http/Controllers/Examples/FlashController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

export default function FlashData({ sources }: ExamplePageProps) {
    const { flash } = usePage();

    return (
        <>
            <Head title="Flash data" />
            <ExampleSection
                title="Flash data"
                description="Datos de una sola vez que no quedan en el historial del navegador. El hook useFlashToast los convierte en toasts."
                sources={sources}
            >
                <Demo title="Flash desde el servidor (Inertia::flash + Inertia::back)">
                    <Form
                        {...FlashController.send.form()}
                        options={{ preserveScroll: true }}
                        className="space-y-3"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="flash-type">Tipo</Label>
                                    <select
                                        id="flash-type"
                                        name="type"
                                        defaultValue="success"
                                        className="h-9 rounded-md border bg-transparent px-2 text-sm"
                                    >
                                        <option value="success">success</option>
                                        <option value="info">info</option>
                                        <option value="warning">warning</option>
                                        <option value="error">error</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="flash-message">
                                        Mensaje
                                    </Label>
                                    <Input
                                        id="flash-message"
                                        name="message"
                                        defaultValue="Hola desde el servidor"
                                    />
                                    <InputError message={errors.message} />
                                </div>
                                <Button disabled={processing}>
                                    Enviar flash
                                </Button>
                            </>
                        )}
                    </Form>
                </Demo>

                <Demo title="Flash desde el cliente (router.flash)">
                    <Button
                        variant="outline"
                        onClick={() =>
                            router.flash('toast', {
                                type: 'info',
                                message: 'Flash armado en el cliente',
                            })
                        }
                    >
                        router.flash
                    </Button>
                </Demo>

                <Demo title="page.flash actual">
                    <pre className="text-xs">
                        {JSON.stringify(flash, null, 2)}
                    </pre>
                </Demo>
            </ExampleSection>
        </>
    );
}

FlashData.layout = { breadcrumbs: examplesBreadcrumbs('flash-data') };
