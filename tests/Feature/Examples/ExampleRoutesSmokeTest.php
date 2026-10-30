<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Sleep;

/**
 * Rutas que por diseno no responden 200.
 */
const EXAMPLES_NON_OK_ROUTES = [
    'examples.error-handling.boom',
    'examples.error-handling.missing',
    'examples.error-handling.expired',
    'examples.error-handling.external',
    'examples.scroll-management.fragment',
];

function exampleGetRouteNames(): array
{
    return collect(Route::getRoutes()->getRoutes())
        ->filter(fn ($route) => in_array('GET', $route->methods(), true))
        ->filter(fn ($route) => str_starts_with((string) $route->getName(), 'examples.'))
        ->filter(fn ($route) => $route->parameterNames() === [])
        ->map(fn ($route) => $route->getName())
        ->reject(fn (string $name) => in_array($name, EXAMPLES_NON_OK_ROUTES, true))
        ->values()
        ->all();
}

beforeEach(function () {
    Sleep::fake();
    Note::factory()->count(12)->create();
    $this->actingAs(User::factory()->create());
});

test('AC4: hay rutas examples.* registradas para el smoke', function () {
    expect(exampleGetRouteNames())->not->toBeEmpty()->toContain('examples.index', 'examples.edge-cases');
});

test('AC4: cada ruta GET examples.* responde 200 autenticado y con sources', function () {
    foreach (exampleGetRouteNames() as $name) {
        $response = $this->get(route($name));

        expect($response->status())->toBe(200, "{$name} no respondio 200");

        $response->assertInertia(function ($page) use ($name) {
            $props = $page->toArray()['props'];
            expect($props['sources'] ?? [])->not->toBeEmpty("{$name} sin sources");
        });
    }
});

test('AC4: cada entrada del catalogo TS apunta a una ruta registrada', function () {
    preg_match_all("/slug: '([a-z-]+)'/", file_get_contents(resource_path('js/lib/examples-catalog.ts')), $matches);

    expect($matches[1])->not->toBeEmpty();

    foreach ($matches[1] as $slug) {
        expect(Route::has("examples.{$slug}"))->toBeTrue("slug {$slug} sin ruta examples.{$slug}");
        expect(resource_path("js/pages/examples/{$slug}.tsx"))->toBeFile();
    }
});

test('AC4: las rutas examples.* de escritura requieren autenticacion', function () {
    auth()->logout();

    $this->post(route('examples.use-http.echo'), ['message' => 'hola'])->assertRedirect(route('login'));
});
