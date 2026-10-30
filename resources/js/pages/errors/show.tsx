import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';

const messages: Record<number, string> = {
    403: 'No tenés permiso para ver esta página.',
    404: 'La página que buscás no existe.',
    419: 'Tu sesión expiró. Recargá la página e intentá de nuevo.',
    500: 'Algo salió mal en el servidor.',
    503: 'El servicio no está disponible por ahora.',
};

export default function ErrorPage({ status }: { status: number }) {
    return (
        <>
            <Head title={`Error ${status}`} />
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-6xl font-semibold">{status}</p>
                <p className="text-muted-foreground">
                    {messages[status] ?? 'Error inesperado.'}
                </p>
                <Button asChild>
                    <Link href={home()}>Volver al inicio</Link>
                </Button>
            </div>
        </>
    );
}
