<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

function validNotePayload(array $overrides = []): array
{
    return [
        'title' => 'Una nota de prueba',
        'body' => 'Contenido de la nota.',
        'category' => 'inertia',
        ...$overrides,
    ];
}

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

test('AC9: el POST valido crea la Note, redirige al ejemplo y deja flash de exito', function (string $slug) {
    $this->post(route("examples.{$slug}.store"), validNotePayload())
        ->assertRedirect(route("examples.{$slug}"))
        ->assertInertiaFlash('toast', ['type' => 'success', 'message' => 'Note created.']);

    $note = Note::sole();
    expect($note->title)->toBe('Una nota de prueba');
    expect($note->published_at)->not->toBeNull();
})->with(['forms-component', 'forms-use-form']);

test('AC9: la pagina del formulario lista las ultimas notas y sources', function (string $slug) {
    Note::factory()->count(7)->create();

    $this->get(route("examples.{$slug}"))
        ->assertInertia(fn (Assert $page) => $page
            ->component("examples/{$slug}")
            ->has('notes', 5)
            ->has('sources'));
})->with(['forms-component', 'forms-use-form']);

test('AC10: title vacio, demasiado largo o campos faltantes fallan sin crear nada', function (array $override, string $field) {
    $this->post(route('examples.forms-component.store'), validNotePayload($override))
        ->assertSessionHasErrors($field);

    expect(Note::count())->toBe(0);
})->with([
    'title vacio' => [['title' => ''], 'title'],
    'title de 256 caracteres' => [['title' => str_repeat('a', 256)], 'title'],
    'body vacio' => [['body' => ''], 'body'],
    'categoria invalida' => [['category' => 'otra'], 'category'],
]);

test('AC10: un title de exactamente 255 caracteres es valido', function () {
    $this->post(route('examples.forms-use-form.store'), validNotePayload(['title' => str_repeat('a', 255)]))
        ->assertSessionHasNoErrors();

    expect(Note::count())->toBe(1);
});

test('AC11: los errores del form A no aparecen en el form B y viceversa', function () {
    $page = route('examples.forms-validation');

    $this->from($page)->post(route('examples.forms-validation.bag', 'formA'), ['title' => ''])
        ->assertRedirect($page);

    $this->get($page)->assertInertia(fn (Assert $p) => $p
        ->has('errors.formA.title')
        ->missing('errors.formB'));

    $this->from($page)->post(route('examples.forms-validation.bag', 'formB'), ['title' => 'corto'])
        ->assertRedirect($page);

    $this->get($page)->assertInertia(fn (Assert $p) => $p
        ->has('errors.formB.title')
        ->missing('errors.formA'));

    expect(Note::count())->toBe(0);
});

test('AC11: un bag desconocido no existe como ruta', function () {
    $this->post('/examples/forms-validation/bags/formC', ['title' => 'x'])->assertNotFound();
});

test('AC12: precognition valida responde 204 con Precognition-Success y no persiste', function () {
    $this->withHeader('Precognition', 'true')
        ->post(route('examples.forms-validation.precognitive'), validNotePayload())
        ->assertNoContent()
        ->assertHeader('Precognition-Success', 'true');

    expect(Note::count())->toBe(0);
});

test('AC12: precognition invalida responde 422 con errores y no persiste', function () {
    $this->withHeader('Precognition', 'true')
        ->postJson(route('examples.forms-validation.precognitive'), validNotePayload(['title' => '']))
        ->assertStatus(422)
        ->assertJsonValidationErrors('title')
        ->assertHeader('Precognition', 'true');

    expect(Note::count())->toBe(0);
});

test('AC12: la misma ruta sin header Precognition si persiste', function () {
    $this->post(route('examples.forms-validation.precognitive'), validNotePayload())
        ->assertRedirect(route('examples.forms-validation'));

    expect(Note::count())->toBe(1);
});

test('AC13: la imagen valida se guarda en el disco public y se asocia a la nota', function () {
    Storage::fake('public');

    $this->post(route('examples.file-uploads.store'), [
        'title' => 'Con adjunto',
        'attachment' => UploadedFile::fake()->image('a.jpg'),
    ])->assertRedirect(route('examples.file-uploads'))
        ->assertSessionHasNoErrors();

    $note = Note::sole();
    expect($note->title)->toBe('Con adjunto');
    expect($note->attachment_path)->toStartWith('note-attachments/');
    Storage::disk('public')->assertExists($note->attachment_path);
});

test('AC13: un .php es rechazado y no se guarda nada', function () {
    Storage::fake('public');

    $this->post(route('examples.file-uploads.store'), [
        'title' => 'Malicioso',
        'attachment' => UploadedFile::fake()->create('shell.php', 10, 'application/x-php'),
    ])->assertSessionHasErrors('attachment');

    expect(Note::count())->toBe(0);
    expect(Storage::disk('public')->allFiles())->toBeEmpty();
});

test('AC13: un archivo de mas de 2 MB es rechazado por tamano y no se guarda nada', function () {
    Storage::fake('public');

    $this->post(route('examples.file-uploads.store'), [
        'title' => 'Enorme',
        'attachment' => UploadedFile::fake()->image('big.jpg')->size(2049),
    ])->assertSessionHasErrors('attachment');

    expect(session('errors')->first('attachment'))->toContain('2048');
    expect(Note::count())->toBe(0);
    expect(Storage::disk('public')->allFiles())->toBeEmpty();
});

test('AC13: sin archivo o sin title falla la validacion', function () {
    Storage::fake('public');

    $this->post(route('examples.file-uploads.store'), ['title' => 'Sin archivo'])->assertSessionHasErrors('attachment');
    $this->post(route('examples.file-uploads.store'), ['attachment' => UploadedFile::fake()->image('a.jpg')])->assertSessionHasErrors('title');

    expect(Note::count())->toBe(0);
});

test('AC13: validateFiles precognitivo con archivo valido responde 204 y no guarda nada', function () {
    Storage::fake('public');

    $this->withHeader('Precognition', 'true')
        ->post(route('examples.file-uploads.store'), [
            'title' => 'Solo validar',
            'attachment' => UploadedFile::fake()->image('a.jpg'),
        ])
        ->assertNoContent()
        ->assertHeader('Precognition-Success', 'true');

    expect(Note::count())->toBe(0);
    expect(Storage::disk('public')->allFiles())->toBeEmpty();
});

test('AC13: validateFiles precognitivo rechaza un .txt y un archivo de mas de 2 MB sin guardar', function (UploadedFile $file) {
    Storage::fake('public');

    $this->withHeader('Precognition', 'true')
        ->post(route('examples.file-uploads.store'), ['title' => 'Invalido', 'attachment' => $file], ['Accept' => 'application/json'])
        ->assertStatus(422)
        ->assertJsonValidationErrors('attachment');

    expect(Note::count())->toBe(0);
    expect(Storage::disk('public')->allFiles())->toBeEmpty();
})->with([
    'txt' => fn () => UploadedFile::fake()->create('notas.txt', 5, 'text/plain'),
    'mas de 2 MB' => fn () => UploadedFile::fake()->image('big.jpg')->size(2049),
]);
