<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\MakesInertiaRequests;

pest()->use(MakesInertiaRequests::class);

beforeEach(function () {
    config(['app.debug' => false]);
    $this->actingAs(User::factory()->create());
});

test('AC25: missing renderiza la pagina Inertia errors/show con status 404', function () {
    $this->get(route('examples.error-handling.missing'))
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page
            ->component('errors/show')
            ->where('status', 404));
});

test('AC25: missing como visita Inertia tambien responde errors/show 404', function () {
    $this->withHeaders($this->inertiaHeaders())
        ->get(route('examples.error-handling.missing'))
        ->assertNotFound()
        ->assertHeader('X-Inertia', 'true')
        ->assertJsonPath('component', 'errors/show')
        ->assertJsonPath('props.status', 404);
});

test('AC25: expired (419) y boom (500) usan errors/show con su status', function (string $route, int $status) {
    $this->get(route($route))
        ->assertStatus($status)
        ->assertInertia(fn (Assert $page) => $page
            ->component('errors/show')
            ->where('status', $status)
            ->has('auth.user'));
})->with([
    'expired' => ['examples.error-handling.expired', 419],
    'boom' => ['examples.error-handling.boom', 500],
]);

test('AC25: con Accept json el error sigue siendo JSON y no HTML/Inertia', function () {
    $response = $this->getJson(route('examples.error-handling.missing'))->assertNotFound();

    expect($response->headers->get('Content-Type'))->toContain('application/json');
    expect($response->headers->has('X-Inertia'))->toBeFalse();
    expect($response->json())->not->toHaveKey('component');
});

test('AC25: con app.debug activo el 500 no se reemplaza por la pagina Inertia', function () {
    config(['app.debug' => true]);

    $response = $this->get(route('examples.error-handling.boom'))->assertStatus(500);

    expect($response->headers->has('X-Inertia'))->toBeFalse();
    expect($response->getContent())->toContain('Example exception thrown on purpose');
});

test('AC25: un 404 de una ruta inexistente fuera del showcase tambien usa errors/show', function () {
    $this->get('/ruta-que-no-existe')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('errors/show')->where('status', 404));
});

test('AC26: external responde 409 con X-Inertia-Location en una visita Inertia', function () {
    $this->withHeaders($this->inertiaHeaders())
        ->get(route('examples.error-handling.external'))
        ->assertStatus(409)
        ->assertHeader('X-Inertia-Location', 'https://inertiajs.com');
});

test('AC26: external redirige 302 en una peticion HTTP normal', function () {
    $this->get(route('examples.error-handling.external'))->assertRedirect('https://inertiajs.com');
});

test('AC25: la pagina error-handling responde 200 con sus fuentes', function () {
    $this->get(route('examples.error-handling'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('examples/error-handling')->has('sources'));
});
