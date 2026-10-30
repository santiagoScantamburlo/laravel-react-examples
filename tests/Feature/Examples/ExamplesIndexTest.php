<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('AC1: un invitado es redirigido al login', function () {
    $this->get(route('examples.index'))->assertRedirect(route('login'));
});

test('AC1: un usuario autenticado ve el componente examples/index', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('examples.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('examples/index'));
});

test('AC2: la prop sources es una lista no vacia con path relativo, language y code', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('examples.index'))
        ->assertInertia(function (Assert $page) {
            $sources = $page->toArray()['props']['sources'];

            expect($sources)->toBeArray()->not->toBeEmpty();

            foreach ($sources as $source) {
                expect($source)->toHaveKeys(['path', 'language', 'code']);
                expect($source['code'])->toBeString()->not->toBeEmpty();
                expect($source['language'])->toBeString()->not->toBeEmpty();
                expect($source['path'])->not->toStartWith('/');
                expect(base_path($source['path']))->toBeFile();
            }

            expect(collect($sources)->pluck('path'))->toContain('routes/examples.php');
        });
});
