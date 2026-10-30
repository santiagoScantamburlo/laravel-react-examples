<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\MakesInertiaRequests;

pest()->use(MakesInertiaRequests::class);

beforeEach(function () {
    Sleep::fake();
    $this->actingAs(User::factory()->create());
});

test('AC22: like incrementa likes_count en 1 y redirige', function () {
    $note = Note::factory()->create(['likes_count' => 0]);

    $this->from(route('examples.optimistic-updates'))
        ->post(route('examples.notes.like', $note))
        ->assertRedirect(route('examples.optimistic-updates'));

    expect($note->fresh()->likes_count)->toBe(1);
});

test('AC22: dos likes seguidos dejan likes_count en 2', function () {
    $note = Note::factory()->create(['likes_count' => 0]);

    $this->post(route('examples.notes.like', $note));
    $this->post(route('examples.notes.like', $note));

    expect($note->fresh()->likes_count)->toBe(2);
});

test('AC22: like con fail=1 devuelve el error like y no incrementa', function () {
    $note = Note::factory()->create(['likes_count' => 5]);
    $page = route('examples.optimistic-updates');

    $this->from($page)->post(route('examples.notes.like', ['note' => $note, 'fail' => 1]))
        ->assertRedirect($page)
        ->assertSessionHasErrors(['like' => 'Simulated server failure']);

    expect($note->fresh()->likes_count)->toBe(5);
});

test('AC22: like de una nota inexistente responde 404 y la pagina lista las notas', function () {
    $this->post(route('examples.notes.like', 999999))->assertNotFound();

    Note::factory()->count(8)->create();

    $this->get(route('examples.optimistic-updates'))
        ->assertInertia(fn (Assert $page) => $page->has('notes', 6)->has('notes.0.likes_count'));
});

test('AC23: use-http/echo responde JSON (no Inertia) con el mensaje invertido', function () {
    $response = $this->postJson(route('examples.use-http.echo'), ['message' => 'hola'], ['X-Example-Client' => 'pest'])
        ->assertOk()
        ->assertJson(['echo' => 'aloh', 'viaInterceptor' => 'pest'])
        ->assertJsonStructure(['echo', 'receivedAt', 'viaInterceptor']);

    expect($response->headers->has('X-Inertia'))->toBeFalse();
    expect($response->json())->not->toHaveKey('component');
});

test('AC23: payload invalido responde 422 con errors', function (array $payload) {
    $this->postJson(route('examples.use-http.echo'), $payload)
        ->assertStatus(422)
        ->assertJsonValidationErrors('message');
})->with([
    'sin message' => [[]],
    'muy corto' => [['message' => 'ab']],
    'muy largo' => [['message' => str_repeat('a', 101)]],
]);

test('AC24: remember-and-history responde 200 y marca encryptHistory', function () {
    $response = $this->inertiaRequest(route('examples.remember-and-history'))->assertOk();

    expect($response->json('encryptHistory'))->toBeTrue();

    $this->get(route('examples.remember-and-history'))
        ->assertInertia(fn (Assert $page) => $page->component('examples/remember-and-history'));
});

test('AC24: otras paginas del showcase no cifran el historial', function () {
    $response = $this->inertiaRequest(route('examples.shared-props'))->assertOk();

    expect($response->json())->not->toHaveKey('encryptHistory');
});

test('AC24: clear redirige y la pagina siguiente pide limpiar el historial', function () {
    $page = route('examples.remember-and-history');

    $this->post(route('examples.remember-and-history.clear'))->assertRedirect($page);

    $follow = $this->inertiaRequest($page)->assertOk();
    expect($follow->json('clearHistory'))->toBeTrue();
});

test('scroll-management: touch redirige con flash y fragment preserva el fragmento', function () {
    $this->from(route('examples.scroll-management'))
        ->post(route('examples.scroll-management.touch'))
        ->assertRedirect(route('examples.scroll-management'))
        ->assertInertiaFlash('toast');

    $this->get(route('examples.scroll-management.fragment'))
        ->assertRedirect(route('examples.scroll-management'));
});
