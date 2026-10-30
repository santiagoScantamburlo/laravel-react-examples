<?php

use App\Support\SourceFiles;
use Illuminate\Http\Request;
use Inertia\PropertyContext;

function resolveSourceFiles(string ...$paths): array
{
    return SourceFiles::make(...$paths)->toInertiaProperty(new PropertyContext('sources', [], Request::create('/')));
}

test('AC3: rechaza rutas fuera de la allowlist', function (string $path) {
    expect(fn () => resolveSourceFiles($path))->toThrow(InvalidArgumentException::class);
})->with([
    'env' => '.env',
    'path traversal' => '../secret',
    'traversal embebido' => 'app/../.env',
    'absoluta' => '/etc/passwd',
    'storage' => 'storage/logs/laravel.log',
    'byte nulo' => "routes/examples.php\0.txt",
    'archivo inexistente permitido' => 'routes/no-existe.php',
    'vendor' => 'vendor/autoload.php',
    'extension no permitida' => 'database/database.sqlite',
]);

test('AC3: devuelve el contenido real de un archivo permitido', function () {
    $result = resolveSourceFiles('routes/examples.php', 'vite.config.ts');

    expect($result)->toHaveCount(2);
    expect($result[0])->toBe([
        'path' => 'routes/examples.php',
        'language' => 'php',
        'code' => file_get_contents(base_path('routes/examples.php')),
    ]);
    expect($result[1]['language'])->toBe('ts');
});

test('AC3: infiere el language segun la extension', function (string $path, string $language) {
    expect(resolveSourceFiles($path)[0]['language'])->toBe($language);
})->with([
    ['resources/views/app.blade.php', 'blade'],
    ['resources/js/app.tsx', 'tsx'],
    ['docs/inertia-edge-cases.md', 'md'],
]);
