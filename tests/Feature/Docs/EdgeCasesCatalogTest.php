<?php

use Illuminate\Support\Facades\File;

/**
 * Parsea docs/inertia-edge-cases.md en entradas `### [EC-NN] titulo`.
 *
 * @return array<int, array{id: string, title: string, body: string, fields: array<string, string>}>
 */
function edgeCaseEntries(): array
{
    $chunks = preg_split('/^### \[(EC-\d+)\] (.*)$/m', File::get(base_path('docs/inertia-edge-cases.md')), -1, PREG_SPLIT_DELIM_CAPTURE);
    $entries = [];

    for ($i = 1; $i < count($chunks); $i += 3) {
        // El ultimo bloque de una entrada puede arrastrar el `## ` de la siguiente area.
        $body = preg_split('/^## /m', $chunks[$i + 2])[0];
        preg_match_all('/^- \*\*([^*]+)\*\*: (.+)$/m', $body, $fields);

        $entries[] = [
            'id' => $chunks[$i],
            'title' => $chunks[$i + 1],
            'body' => $body,
            'fields' => array_combine($fields[1], $fields[2]),
        ];
    }

    return $entries;
}

function edgeCaseCatalogSlugs(): array
{
    preg_match_all("/slug: '([a-z-]+)'/", File::get(resource_path('js/lib/examples-catalog.ts')), $matches);

    return $matches[1];
}

test('AC28: el catalogo tiene al menos 60 entradas EC con ids unicos', function () {
    $entries = edgeCaseEntries();

    expect(count($entries))->toBeGreaterThanOrEqual(60);
    expect(collect($entries)->pluck('id')->duplicates())->toBeEmpty();
    expect(substr_count(File::get(base_path('docs/inertia-edge-cases.md')), '### [EC-'))->toBe(count($entries));
});

test('AC28: cada entrada tiene Area, Sintoma, Causa, Mitigacion y Estado no vacios', function () {
    foreach (edgeCaseEntries() as $entry) {
        foreach (['Área', 'Síntoma', 'Causa', 'Mitigación', 'Estado'] as $field) {
            expect(isset($entry['fields'][$field]))->toBeTrue("{$entry['id']} sin campo {$field}");
            expect(trim($entry['fields'][$field]))->not->toBe('', "{$entry['id']} campo {$field} vacio");
        }
    }
});

test('AC28: hay un encabezado ## por cada area del cuadro 3.5 (slug entre parentesis)', function () {
    $headings = collect(preg_split('/\R/', File::get(base_path('docs/inertia-edge-cases.md'))))
        ->filter(fn (string $line) => str_starts_with($line, '## '));

    $areas = [
        'index', 'links-and-visits', 'partial-reloads', 'deferred-props', 'forms-component', 'forms-use-form',
        'forms-validation', 'file-uploads', 'shared-props', 'once-props', 'flash-data', 'layout-props', 'polling',
        'prefetching', 'instant-visits', 'infinite-scroll', 'merge-props', 'optimistic-updates', 'use-http',
        'remember-and-history', 'scroll-management', 'error-handling', 'head-and-titles', 'wayfinder', 'ssr',
        'testing', 'edge-cases',
    ];

    foreach ($areas as $slug) {
        expect($headings->contains(fn (string $h) => str_ends_with($h, "({$slug})")))->toBeTrue("falta un ## para el area {$slug}");
    }
});

test('AC28: cada area del cuadro 3.5 tiene al menos una entrada EC', function () {
    $doc = File::get(base_path('docs/inertia-edge-cases.md'));

    foreach (preg_split('/^## /m', $doc) as $section) {
        if (preg_match('/^[^\n]*\(([a-z-]+)\)\n/', $section, $m)) {
            expect(substr_count($section, '### [EC-'))->toBeGreaterThanOrEqual(1, "el area {$m[1]} no tiene entradas");
        }
    }
});

test('AC29: cada Estado "cubierto por examples/<slug>" referencia un slug del catalogo', function () {
    $slugs = edgeCaseCatalogSlugs();
    $covered = 0;

    foreach (edgeCaseEntries() as $entry) {
        $estado = $entry['fields']['Estado'];

        if (! str_contains($estado, 'cubierto')) {
            expect($estado)->toContain('solo documentado');

            continue;
        }

        $covered++;
        expect(preg_match('#^cubierto por examples/[a-z-]+$#', $estado))->toBe(1);
        expect(in_array(str($estado)->after('examples/')->toString(), $slugs, true))->toBeTrue("{$entry['id']} referencia un slug inexistente");
    }

    expect($covered)->toBeGreaterThan(0);
});
