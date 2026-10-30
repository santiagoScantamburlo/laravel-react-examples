<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\MakesInertiaRequests;

pest()->use(MakesInertiaRequests::class);

beforeEach(function () {
    Sleep::fake();
    Note::factory()->count(40)->create();
    $this->actingAs(User::factory()->create());
});

test('AC18: polling expone una prop que cambia entre requests', function () {
    $first = $this->get(route('examples.polling'))->inertiaProps('ticker');

    $this->travel(5)->seconds();

    $second = $this->get(route('examples.polling'))->inertiaProps('ticker');

    expect($first)->toHaveKeys(['value', 'at']);
    expect($second['at'])->not->toBe($first['at']);
});

test('AC18: el reload parcial con only ticker devuelve solo esa prop', function () {
    $this->get(route('examples.polling'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/polling')
            ->has('notesCount')
            ->reloadOnly('ticker', fn (Assert $reload) => $reload
                ->has('ticker.value')
                ->missing('notesCount')
                ->missing('sources')));
});

test('AC19: prefetching lista notas con links y su fuente usa prefetch', function () {
    $this->get(route('examples.prefetching'))
        ->assertInertia(function (Assert $page) {
            $page->component('examples/prefetching')->has('notes', 8);

            $tsx = collect($page->toArray()['props']['sources'])->firstWhere('path', 'resources/js/pages/examples/prefetching.tsx');
            expect($tsx['code'])->toContain('prefetch');
        });
});

test('AC19: el detalle responde 200 con la nota', function () {
    $note = Note::factory()->create(['title' => 'Detalle visible']);

    $this->get(route('examples.prefetching.detail', $note))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('examples/note-detail')
            ->where('note.id', $note->id)
            ->where('note.title', 'Detalle visible'));
});

test('AC19: el detalle de un id inexistente responde 404', function () {
    $this->get(route('examples.prefetching.detail', 999999))->assertNotFound();
});

test('AC19: el detalle con slow=1 duerme una vez', function () {
    $this->get(route('examples.prefetching.detail', ['note' => Note::first(), 'slow' => 1]))->assertOk();

    Sleep::assertSleptTimes(1);
});

test('AC20: infinite-scroll trae la primera pagina y scrollProps', function () {
    $response = $this->inertiaRequest(route('examples.infinite-scroll'))->assertOk();

    expect($response->json('props.notes.data'))->toHaveCount(10);
    expect($response->json('mergeProps'))->toBe(['notes.data']);
    expect($response->json('scrollProps.notes'))->toMatchArray([
        'pageName' => 'page',
        'currentPage' => 1,
        'nextPage' => 2,
        'previousPage' => null,
    ]);
});

test('AC20: la pagina 2 con merge intent append trae los items siguientes sin repetir ids', function () {
    $first = collect($this->inertiaRequest(route('examples.infinite-scroll'))->json('props.notes.data'))->pluck('id');

    $second = $this->inertiaRequest(route('examples.infinite-scroll', ['page' => 2]), [
        'X-Inertia-Infinite-Scroll-Merge-Intent' => 'append',
        'X-Inertia-Partial-Component' => 'examples/infinite-scroll',
        'X-Inertia-Partial-Data' => 'notes',
    ])->assertOk();

    $secondIds = collect($second->json('props.notes.data'))->pluck('id');

    expect($secondIds)->toHaveCount(10);
    expect($secondIds->intersect($first))->toBeEmpty();
    expect($secondIds->first())->toBe($first->last() + 1);
    expect($second->json('scrollProps.notes'))->toMatchArray(['currentPage' => 2, 'previousPage' => 1, 'nextPage' => 3]);
});

test('AC20: la ultima pagina no tiene nextPage', function () {
    $last = $this->inertiaRequest(route('examples.infinite-scroll', ['page' => 4]));

    expect($last->json('props.notes.data'))->toHaveCount(10);
    expect($last->json('scrollProps.notes.nextPage'))->toBeNull();
});

test('AC21: merge-props declara mergeProps, prependProps, deepMergeProps y matchPropsOn', function () {
    $page = $this->inertiaRequest(route('examples.merge-props'))->assertOk();

    expect($page->json('mergeProps'))->toBe(['feed']);
    expect($page->json('prependProps'))->toBe(['recent']);
    expect($page->json('deepMergeProps'))->toBe(['tally']);
    expect($page->json('matchPropsOn'))->toBe(['feed.id']);
    expect($page->json('props.feed'))->toHaveCount(5);
    expect($page->json('props.hasMore'))->toBeTrue();
});

test('AC21: pagina 2 trae las notas siguientes y reset quita feed de mergeProps', function () {
    $headers = [
        'X-Inertia-Partial-Component' => 'examples/merge-props',
        'X-Inertia-Partial-Data' => 'feed,tally',
    ];

    $merged = $this->inertiaRequest(route('examples.merge-props', ['page' => 2]), $headers);
    expect($merged->json('mergeProps'))->toBe(['feed']);
    expect(collect($merged->json('props.feed'))->pluck('id')->all())->toBe([6, 7, 8, 9, 10]);

    $reset = $this->inertiaRequest(route('examples.merge-props', ['page' => 2]), [...$headers, 'X-Inertia-Reset' => 'feed']);
    expect($reset->json('mergeProps'))->toBeNull();
    expect($reset->json('deepMergeProps'))->toBe(['tally']);
    expect($reset->json('props.feed'))->toHaveCount(5);
});

test('AC21: hasMore es false en la ultima pagina', function () {
    $this->get(route('examples.merge-props', ['page' => 8]))
        ->assertInertia(fn (Assert $page) => $page->where('hasMore', false)->has('feed', 5));
});
