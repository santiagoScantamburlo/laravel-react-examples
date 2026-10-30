import { Form, Head, router, useForm } from '@inertiajs/react';
import LinksController from '@/actions/App/Http/Controllers/Examples/LinksController';
import UploadsController from '@/actions/App/Http/Controllers/Examples/UploadsController';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

type Props = ExamplePageProps & {
    uploads: { id: number; title: string; attachment_path: string }[];
};

export default function FileUploads({ uploads, sources }: Props) {
    const precognitiveForm = useForm(UploadsController.store.post(), {
        title: '',
        attachment: null as File | null,
    });

    return (
        <>
            <Head title="Subida de archivos" />
            <ExampleSection
                title="Subida de archivos"
                description="Inertia envía multipart/form-data solo cuando hay un File; progress expone el avance de la subida."
                sources={sources}
            >
                <Demo title="Adjuntar un archivo (jpg, png, webp o pdf hasta 2 MB)">
                    <Form
                        {...UploadsController.store.form()}
                        options={{ preserveScroll: true }}
                        resetOnSuccess
                        className="space-y-4"
                    >
                        {({ errors, processing, progress }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="upload-title">Título</Label>
                                    <Input id="upload-title" name="title" />
                                    <InputError message={errors.title} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="upload-file">Archivo</Label>
                                    <Input
                                        id="upload-file"
                                        type="file"
                                        name="attachment"
                                    />
                                    <InputError message={errors.attachment} />
                                </div>
                                {progress && (
                                    <progress
                                        value={progress.percentage ?? 0}
                                        max={100}
                                        className="w-full"
                                    >
                                        {progress.percentage}%
                                    </progress>
                                )}
                                <Button disabled={processing}>Subir</Button>
                            </>
                        )}
                    </Form>
                </Demo>

                <Demo title="validateFiles(): validar el archivo con precognition (sin subirlo a disco)">
                    <p className="text-sm text-muted-foreground">
                        Por defecto precognition no envía archivos; con{' '}
                        <code>validateFiles()</code> sí. Elegí un .txt o un
                        archivo de más de 2 MB para ver el error al instante;{' '}
                        <code>withoutFileValidation()</code> vuelve al
                        comportamiento por defecto.
                    </p>
                    <div className="grid gap-2">
                        <Label htmlFor="pc-upload-file">Archivo</Label>
                        <Input
                            id="pc-upload-file"
                            type="file"
                            onChange={(e) => {
                                precognitiveForm.setData(
                                    'attachment',
                                    e.target.files?.[0] ?? null,
                                );
                                precognitiveForm
                                    .validateFiles()
                                    .validate('attachment');
                            }}
                        />
                        <InputError
                            message={precognitiveForm.errors.attachment}
                        />
                        {precognitiveForm.validating && (
                            <span className="text-sm text-muted-foreground">
                                Validando...
                            </span>
                        )}
                    </div>
                </Demo>

                <Demo title="forceFormData: un booleano llega como &quot;1&quot;">
                    <p className="text-sm text-muted-foreground">
                        Envía JSON sin archivos, pero con{' '}
                        <code>forceFormData: true</code> el cuerpo va como
                        multipart/form-data y <code>true</code> llega como{' '}
                        <code>&quot;1&quot;</code> (mirá el toast).
                    </p>
                    <Button
                        variant="outline"
                        onClick={() =>
                            router.post(
                                LinksController.action.url(),
                                { subscribed: true },
                                { forceFormData: true, preserveScroll: true },
                            )
                        }
                    >
                        POST con forceFormData
                    </Button>
                </Demo>

                <Demo title="Últimas subidas">
                    <ul className="list-disc pl-5 text-sm">
                        {uploads.length === 0 && (
                            <li>Todavía no hay archivos.</li>
                        )}
                        {uploads.map((upload) => (
                            <li key={upload.id}>
                                {upload.title}:{' '}
                                <code>{upload.attachment_path}</code>
                            </li>
                        ))}
                    </ul>
                </Demo>
            </ExampleSection>
        </>
    );
}

FileUploads.layout = { breadcrumbs: examplesBreadcrumbs('file-uploads') };
