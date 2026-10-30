import { Form, Head, useFormContext } from '@inertiajs/react';
import { useState } from 'react';
import FormsController from '@/actions/App/Http/Controllers/Examples/FormsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: NoteItem[] };

function ProcessingBadge() {
    const form = useFormContext();

    return form?.processing ? (
        <span className="text-sm text-muted-foreground">Enviando...</span>
    ) : null;
}

export default function FormsComponent({ notes, sources }: Props) {
    const [submitCount, setSubmitCount] = useState(0);

    return (
        <>
            <Head title="Formularios: <Form>" />
            <ExampleSection
                title="Formularios con el componente <Form>"
                description="Form + Wayfinder .form(), slot props, resetOnSuccess, setDefaultsOnSuccess, disableWhileProcessing, transform y useFormContext."
                sources={sources}
            >
                <Demo title="Crear nota">
                    <Form
                        {...FormsController.storeComponent.form()}
                        options={{ preserveScroll: true }}
                        resetOnSuccess
                        setDefaultsOnSuccess
                        disableWhileProcessing
                        transform={(data) => ({
                            ...data,
                            title: String(data.title ?? '').trim(),
                        })}
                        onSubmitComplete={() => setSubmitCount((n) => n + 1)}
                        className="space-y-4"
                    >
                        {({
                            errors,
                            processing,
                            recentlySuccessful,
                            isDirty,
                        }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="title">Título</Label>
                                    <Input id="title" name="title" />
                                    <InputError message={errors.title} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="body">Contenido</Label>
                                    <Input id="body" name="body" />
                                    <InputError message={errors.body} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="category">Categoría</Label>
                                    <select
                                        id="category"
                                        name="category"
                                        defaultValue="laravel"
                                        className="h-9 rounded-md border bg-transparent px-2 text-sm"
                                    >
                                        <option value="laravel">laravel</option>
                                        <option value="inertia">inertia</option>
                                        <option value="react">react</option>
                                    </select>
                                    <InputError message={errors.category} />
                                </div>
                                <div className="flex items-center gap-3">
                                    <Button disabled={processing}>
                                        Guardar
                                    </Button>
                                    <ProcessingBadge />
                                    {recentlySuccessful && (
                                        <span className="text-sm text-green-600">
                                            Guardado
                                        </span>
                                    )}
                                    {isDirty && (
                                        <span className="text-sm text-muted-foreground">
                                            Cambios sin guardar
                                        </span>
                                    )}
                                </div>
                            </>
                        )}
                    </Form>
                    <p className="text-sm text-muted-foreground">
                        Envíos completados (onSubmitComplete): {submitCount}
                    </p>
                </Demo>

                <Demo title="Últimas notas">
                    <ul className="list-disc pl-5 text-sm">
                        {notes.map((note) => (
                            <li key={note.id}>
                                {note.title} ({note.category})
                            </li>
                        ))}
                    </ul>
                </Demo>
            </ExampleSection>
        </>
    );
}

FormsComponent.layout = { breadcrumbs: examplesBreadcrumbs('forms-component') };
