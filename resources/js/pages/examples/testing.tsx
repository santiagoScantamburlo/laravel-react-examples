import { Head } from '@inertiajs/react';
import ExampleSection, { Demo } from '@/components/examples/example-section';
import { examplesBreadcrumbs } from '@/lib/examples-catalog';
import type { ExamplePageProps } from '@/types/examples';

const snippet = `use Inertia\\Testing\\AssertableInertia as Assert;

it('renders the dashboard', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('auth.user'));
});

// Partial reloads and deferred props
$response->assertInertia(fn (Assert $page) => $page
    ->reloadOnly('stats', fn (Assert $reload) => $reload->has('stats'))
    ->loadDeferredProps(fn (Assert $reload) => $reload->has('summary')));`;

export default function Testing({ sources }: ExamplePageProps) {
    return (
        <>
            <Head title="Testing" />
            <ExampleSection
                title="Testing"
                description="assertInertia comprueba componente y props; reloadOnly/reloadExcept simulan partial reloads y loadDeferredProps resuelve las props diferidas. config/inertia.php valida que el componente exista."
                sources={sources}
            >
                <Demo title="Ejemplo con Pest">
                    <pre className="overflow-auto text-xs">{snippet}</pre>
                </Demo>
            </ExampleSection>
        </>
    );
}

Testing.layout = { breadcrumbs: examplesBreadcrumbs('testing') };
