import { Form, Head, useForm } from '@inertiajs/react';
import ValidationController from '@/actions/App/Http/Controllers/Examples/ValidationController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

function BagForm({ bag, hint }: { bag: 'formA' | 'formB'; hint: string }) {
    return (
        <Form
            {...ValidationController.storeBag.form({ bag })}
            errorBag={bag}
            options={{ preserveScroll: true }}
            className="space-y-2"
        >
            {({ errors, processing }) => (
                <>
                    <Label htmlFor={`${bag}-title`}>
                        {bag}: {hint}
                    </Label>
                    <Input id={`${bag}-title`} name="title" />
                    <InputError message={errors.title} />
                    <Button disabled={processing} size="sm">
                        Validar {bag}
                    </Button>
                </>
            )}
        </Form>
    );
}

export default function FormsValidation({ sources }: ExamplePageProps) {
    const form = useForm(ValidationController.storePrecognitive.post(), {
        title: '',
        body: '',
        category: 'laravel',
    });

    return (
        <>
            <Head title="Validación y precognition" />
            <ExampleSection
                title="Validación, error bags y precognition"
                description="Errores de validación del servidor, dos formularios con errorBag distintos y validación en vivo sin ejecutar la acción."
                sources={sources}
            >
                <Demo title="errorBag: el mismo campo `title` en dos formularios">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <BagForm bag="formA" hint="requerido" />
                        <BagForm bag="formB" hint="mínimo 10 caracteres" />
                    </div>
                </Demo>

                <Demo title="Precognition (validate en blur, sin guardar)">
                    <form
                        className="space-y-4"
                        onSubmit={(event) => {
                            event.preventDefault();
                            form.submit({
                                preserveScroll: true,
                                onSuccess: () => form.reset(),
                            });
                        }}
                    >
                        <div className="grid gap-2">
                            <Label htmlFor="pc-title">Título</Label>
                            <Input
                                id="pc-title"
                                value={form.data.title}
                                onChange={(e) =>
                                    form.setData('title', e.target.value)
                                }
                                onBlur={() => form.validate('title')}
                            />
                            <InputError message={form.errors.title} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="pc-body">Contenido</Label>
                            <Input
                                id="pc-body"
                                value={form.data.body}
                                onChange={(e) =>
                                    form.setData('body', e.target.value)
                                }
                                onBlur={() => form.validate('body')}
                            />
                            <InputError message={form.errors.body} />
                        </div>
                        <div className="flex items-center gap-3">
                            <Button disabled={form.processing}>Guardar</Button>
                            {form.validating && (
                                <span className="text-sm text-muted-foreground">
                                    Validando...
                                </span>
                            )}
                        </div>
                    </form>
                </Demo>
            </ExampleSection>
        </>
    );
}

FormsValidation.layout = {
    breadcrumbs: examplesBreadcrumbs('forms-validation'),
};
