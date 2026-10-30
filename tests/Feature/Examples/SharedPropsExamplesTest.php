<?php

use App\Models\Note;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\MakesInertiaRequests;

pest()->use(MakesInertiaRequests::class);

beforeEach(function () {
    $this->user = User::factory()->create();
    $this->actingAs($this->user);
});

test('AC14: las props compartidas viajan en toda pagina del showcase', function (string $route) {
    $this->get(route($route))
        ->assertInertia(fn (Assert $page) => $page
            ->where('name', config('app.name'))
            ->where('auth.user.id', $this->user->id)
            ->where('auth.user.email', $this->user->email)
            ->where('sidebarOpen', true));
})->with([
    'examples.index',
    'examples.shared-props',
    'examples.flash-data',
    'examples.layout-props',
]);

test('AC14: sidebarOpen refleja la cookie sidebar_state', function () {
    $this->withUnencryptedCookie('sidebar_state', 'false')
        ->get(route('examples.index'))
        ->assertInertia(fn (Assert $page) => $page->where('sidebarOpen', false));
});

test('AC14: shared-props expone las props del controlador y del grupo ExampleStats', function () {
    Note::factory()->count(3)->create();
    Note::factory()->unpublished()->create();

    $this->get(route('examples.shared-props'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/shared-props')
            ->where('totalNotes', 4)
            ->where('publishedNotes', 3)
            ->where('renderedComponent', 'examples/shared-props')
            ->has('alwaysStamp')
            ->has('sharedFromController')
            ->missing('heavy'));
});

test('AC14: la prop always sobrevive a un reload parcial con only y la optional solo viene si se pide', function () {
    Note::factory()->count(2)->create();

    $this->get(route('examples.shared-props'))
        ->assertInertia(fn (Assert $page) => $page
            ->reloadOnly('heavy', fn (Assert $reload) => $reload
                ->has('heavy', 2)
                ->has('alwaysStamp')
                ->missing('name')
                ->missing('totalNotes')
                ->missing('sources')));
});

test('AC15: la once prop viaja en la primera respuesta y figura en onceProps', function () {
    Note::factory()->create(['category' => 'react']);

    $page = $this->inertiaRequest(route('examples.once-props'))->assertOk();

    expect($page->json('props.categories'))->toBe(['react']);
    expect($page->json('onceProps'))->toHaveKeys(['example-categories', 'onceShared']);
    expect($page->json('onceProps.example-categories.prop'))->toBe('categories');
});

test('AC15: en una visita siguiente que la declara la once prop ya no viaja', function () {
    Note::factory()->create();

    $page = $this->inertiaRequest(route('examples.once-props'), [
        'X-Inertia-Except-Once-Props' => 'example-categories,onceShared',
    ])->assertOk();

    expect($page->json('props'))->not->toHaveKeys(['categories', 'onceShared']);
    expect($page->json('props.generatedAt'))->not->toBeNull();
    expect($page->json('onceProps'))->toHaveKey('example-categories');
});

test('AC16: POST flash/send redirige y la respuesta Inertia siguiente trae el flash', function () {
    $page = route('examples.flash-data');

    $this->from($page)->post(route('examples.flash.send'), ['type' => 'info', 'message' => 'Hola flash'])
        ->assertRedirect($page);

    $this->get($page)->assertInertia(fn (Assert $p) => $p
        ->hasFlash('toast', ['type' => 'info', 'message' => 'Hola flash'])
        ->hasFlash('sentAt'));
});

test('AC16: el flash es de una sola vez', function () {
    $page = route('examples.flash-data');

    $this->from($page)->post(route('examples.flash.send'), ['type' => 'success', 'message' => 'Una vez']);
    $this->get($page)->assertInertia(fn (Assert $p) => $p->hasFlash('toast'));
    $this->get($page)->assertInertia(fn (Assert $p) => $p->missingFlash('toast'));
});

test('AC16: type o message invalidos no flashean nada', function (array $payload) {
    $page = route('examples.flash-data');

    $this->from($page)->post(route('examples.flash.send'), $payload)->assertSessionHasErrors();
    $this->get($page)->assertInertia(fn (Assert $p) => $p->missingFlash('toast'));
})->with([
    'type invalido' => [['type' => 'bogus', 'message' => 'x']],
    'message vacio' => [['type' => 'info', 'message' => '']],
    'message largo' => [['type' => 'info', 'message' => str_repeat('a', 121)]],
]);

test('AC17: layout-props renderiza y su codigo fuente muestra Page.layout estatico y setLayoutProps', function () {
    $this->get(route('examples.layout-props'))
        ->assertInertia(function (Assert $page) {
            $page->component('examples/layout-props');

            $tsx = collect($page->toArray()['props']['sources'])
                ->firstWhere('path', 'resources/js/pages/examples/layout-props.tsx');

            expect($tsx['code'])
                ->toContain('LayoutPropsExample.layout')
                ->toContain('breadcrumbs')
                ->toContain('setLayoutProps')
                ->toContain('resetLayoutProps');
        });
});
