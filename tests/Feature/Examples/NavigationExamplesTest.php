<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\MakesInertiaRequests;

pest()->use(MakesInertiaRequests::class);

beforeEach(function () {
    Sleep::fake();
    Note::factory()->count(15)->create();
    $this->actingAs(User::factory()->create());
});

test('AC5: links-and-visits renderiza con items, received y sources', function () {
    $this->get(route('examples.links-and-visits', ['q' => 'abc']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/links-and-visits')
            ->has('items', 5)
            ->where('received.query.q', 'abc')
            ->has('received.handledAt')
            ->has('sources'));
});

test('AC5: las acciones post/put/delete de links-and-visits redirigen con toast', function (string $method) {
    $this->{$method}(route('examples.links-and-visits.action'), ['a' => 1])
        ->assertRedirect()
        ->assertSessionHas('inertia.flash_data.toast');
})->with(['post', 'put', 'delete']);

test('AC6: un reload parcial con only stats devuelve stats y no la prop pesada notes', function () {
    $this->get(route('examples.partial-reloads'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/partial-reloads')
            ->has('notes', 15)
            ->has('stats')
            ->reloadOnly('stats', fn (Assert $reload) => $reload
                ->where('stats.total', 15)
                ->missing('notes')
                ->missing('notesStamp')));
});

test('AC6: un reload excepto stats mantiene notes', function () {
    $this->get(route('examples.partial-reloads'))
        ->assertInertia(fn (Assert $page) => $page
            ->reloadExcept('stats', fn (Assert $reload) => $reload->has('notes', 15)->missing('stats')));
});

test('AC7: la prop optional no viene en la carga inicial y si cuando se pide con only', function () {
    $this->get(route('examples.partial-reloads'))
        ->assertInertia(fn (Assert $page) => $page
            ->missing('report')
            ->missing('related')
            ->reloadOnly('report', fn (Assert $reload) => $reload
                ->has('report.byCategory')
                ->has('report.generatedAt')
                ->missing('stats')));
});

test('AC8: las props deferidas no estan en la primera respuesta y figuran agrupadas', function () {
    $this->get(route('examples.deferred-props'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/deferred-props')
            ->missing('summary')
            ->missing('topNotes')
            ->missing('categories')
            ->missing('flaky'));

    $inertia = $this->inertiaRequest(route('examples.deferred-props'))->assertOk();

    expect($inertia->json('deferredProps'))->toBe([
        'default' => ['summary'],
        'notes' => ['topNotes', 'categories'],
        'risky' => ['flaky'],
    ]);
});

test('AC8: loadDeferredProps resuelve los grupos default y notes', function () {
    $this->get(route('examples.deferred-props'))
        ->assertInertia(fn (Assert $page) => $page
            ->loadDeferredProps(['default', 'notes'], fn (Assert $reload) => $reload
                ->where('summary.total', 15)
                ->has('topNotes', 3)
                ->has('categories')));
});

test('AC8: la prop rescue que lanza excepcion aparece en rescuedProps en vez de 500', function () {
    $partial = $this->inertiaRequest(route('examples.deferred-props'), [
        'X-Inertia-Partial-Component' => 'examples/deferred-props',
        'X-Inertia-Partial-Data' => 'flaky',
    ]);

    $partial->assertOk();
    expect($partial->json('rescuedProps'))->toBe(['flaky']);
    expect($partial->json('props'))->not->toHaveKey('flaky');
});

test('AC5: forceFormData: el booleano multipart llega como "1" en el toast', function () {
    $this->post(route('examples.links-and-visits.action'), ['subscribed' => '1'])
        ->assertRedirect();

    expect(session('inertia.flash_data.toast.message'))->toContain('"subscribed":"1"');
});

test('AC5: el toast de la accion recorta el input a 200 caracteres y no incluye el token', function () {
    $this->post(route('examples.links-and-visits.action'), ['blob' => str_repeat('x', 5000), '_token' => 'secreto'])
        ->assertRedirect();

    $message = session('inertia.flash_data.toast.message');
    expect(mb_strlen($message))->toBeLessThan(260);
    expect($message)->not->toContain('secreto');
});

test('el fuente mostrado en file-uploads, prefetching e infinite-scroll expone las APIs de la iteracion 2', function (string $route, string $path, array $needles) {
    $this->get(route($route))->assertInertia(function (Assert $page) use ($path, $needles) {
        $tsx = collect($page->toArray()['props']['sources'])->firstWhere('path', $path);
        foreach ($needles as $needle) {
            expect($tsx['code'])->toContain($needle);
        }
    });
})->with([
    ['examples.file-uploads', 'resources/js/pages/examples/file-uploads.tsx', ['validateFiles()', 'withoutFileValidation', 'forceFormData']],
    ['examples.prefetching', 'resources/js/pages/examples/prefetching.tsx', ['invalidateCacheTags']],
    ['examples.infinite-scroll', 'resources/js/pages/examples/infinite-scroll.tsx', ['manualAfter', 'autoScroll', 'preserveUrl', 'fetchNext']],
]);
