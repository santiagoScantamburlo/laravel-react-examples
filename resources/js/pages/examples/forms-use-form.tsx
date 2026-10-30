import { Head, useForm } from '@inertiajs/react';
import FormsController from '@/actions/App/Http/Controllers/Examples/FormsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps, NoteItem } from '@/types/examples';

type Props = ExamplePageProps & { notes: NoteItem[] };

export default function FormsUseForm({ notes, sources }: Props) {
    // The first argument makes the form state survive back/forward navigation.
    const form = useForm('examples-use-form', {
        title: '',
        body: '',
        category: 'laravel',
    }).dontRemember('body');

    form.transform((data) => ({ ...data, title: data.title.trim() }));

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post(FormsController.storeUseForm.url(), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <>
            <Head title="Formularios: useForm" />
            <ExampleSection
                title="Formularios con useForm"
                description="El hook devuelve data, setData, errors, processing, progress, isDirty, reset, clearErrors, setError, transform, cancel y recentlySuccessful."
                sources={sources}
            >
                <Demo title="Crear nota">
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="uf-title">Título</Label>
                            <Input
                                id="uf-title"
                                value={form.data.title}
                                onChange={(e) =>
                                    form.setData('title', e.target.value)
                                }
                            />
                            <InputError message={form.errors.title} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="uf-body">
                                Contenido (dontRemember)
                            </Label>
                            <Input
                                id="uf-body"
                                value={form.data.body}
                                onChange={(e) =>
                                    form.setData('body', e.target.value)
                                }
                            />
                            <InputError message={form.errors.body} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="uf-category">Categoría</Label>
                            <select
                                id="uf-category"
                                value={form.data.category}
                                onChange={(e) =>
                                    form.setData('category', e.target.value)
                                }
                                className="h-9 rounded-md border bg-transparent px-2 text-sm"
                            >
                                <option value="laravel">laravel</option>
                                <option value="inertia">inertia</option>
                                <option value="react">react</option>
                            </select>
                            <InputError message={form.errors.category} />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button disabled={form.processing}>Guardar</Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => form.reset()}
                            >
                                reset()
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => form.clearErrors()}
                            >
                                clearErrors()
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() =>
                                    form.setError(
                                        'title',
                                        'Error puesto a mano',
                                    )
                                }
                            >
                                setError()
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => form.cancel()}
                            >
                                cancel()
                            </Button>
                        </div>
                    </form>
                    <pre className="text-xs">
                        {JSON.stringify(
                            {
                                isDirty: form.isDirty,
                                processing: form.processing,
                                hasErrors: form.hasErrors,
                                wasSuccessful: form.wasSuccessful,
                                recentlySuccessful: form.recentlySuccessful,
                                progress: form.progress,
                            },
                            null,
                            2,
                        )}
                    </pre>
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

FormsUseForm.layout = { breadcrumbs: examplesBreadcrumbs('forms-use-form') };
