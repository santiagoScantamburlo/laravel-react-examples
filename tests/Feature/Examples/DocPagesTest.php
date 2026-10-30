<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

test('AC27: las paginas de lectura responden 200 con al menos un archivo en sources', function (string $slug) {
    $this->get(route("examples.{$slug}"))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component("examples/{$slug}")
            ->has('sources', fn (Assert $sources) => $sources->etc())
            ->where('sources.0.code', fn ($code) => is_string($code) && $code !== ''));
})->with(['head-and-titles', 'wayfinder', 'ssr', 'testing', 'edge-cases']);

test('AC27: edge-cases incluye docs/inertia-edge-cases.md', function () {
    $this->get(route('examples.edge-cases'))
        ->assertInertia(function (Assert $page) {
            $doc = collect($page->toArray()['props']['sources'])->firstWhere('path', 'docs/inertia-edge-cases.md');

            expect($doc['language'])->toBe('md');
            expect($doc['code'])->toBe(file_get_contents(base_path('docs/inertia-edge-cases.md')));
        });
});

test('AC27: los invitados no acceden a las paginas de lectura', function (string $slug) {
    auth()->logout();

    $this->get(route("examples.{$slug}"))->assertRedirect(route('login'));
})->with(['head-and-titles', 'wayfinder', 'ssr', 'testing', 'edge-cases']);
