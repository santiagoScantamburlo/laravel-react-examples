<?php

namespace App\Support;

use Inertia\PropertyContext;
use Inertia\ProvidesInertiaProperty;
use InvalidArgumentException;

/**
 * Inertia prop that exposes the real source of repository files so the
 * examples can show their own code. Paths are always literals from code.
 */
final class SourceFiles implements ProvidesInertiaProperty
{
    /**
     * Top-level directories whose files may be shown.
     *
     * @var list<string>
     */
    private const ALLOWED_ROOTS = ['app', 'bootstrap', 'config', 'database', 'docs', 'resources', 'routes', 'tests'];

    /**
     * Individual root-level files that may be shown.
     *
     * @var list<string>
     */
    private const ALLOWED_FILES = ['vite.config.ts'];

    /**
     * @var list<string>
     */
    private array $paths;

    public function __construct(string ...$paths)
    {
        $this->paths = array_values($paths);
    }

    public static function make(string ...$paths): self
    {
        return new self(...$paths);
    }

    /**
     * @return list<array{path: string, language: string, code: string}>
     */
    public function toInertiaProperty(PropertyContext $prop): array
    {
        return array_map(fn (string $path): array => [
            'path' => $path,
            'language' => $this->languageFor($path),
            'code' => $this->read($path),
        ], $this->paths);
    }

    private function read(string $path): string
    {
        if (str_starts_with($path, '/') || str_contains($path, '..') || str_contains($path, "\0")) {
            throw new InvalidArgumentException("Source path [{$path}] is not allowed.");
        }

        $this->languageFor($path);

        if (! in_array($path, self::ALLOWED_FILES, true) && ! in_array(explode('/', $path)[0], self::ALLOWED_ROOTS, true)) {
            throw new InvalidArgumentException("Source path [{$path}] is outside the allowed directories.");
        }

        $root = realpath(base_path());
        $real = realpath(base_path($path));

        if ($root === false || $real === false || ! str_starts_with($real, $root.DIRECTORY_SEPARATOR) || ! is_file($real)) {
            throw new InvalidArgumentException("Source path [{$path}] does not exist inside the project.");
        }

        return (string) file_get_contents($real);
    }

    /**
     * Extension allowlist (php, blade.php, tsx, ts, md); anything else throws.
     */
    private function languageFor(string $path): string
    {
        return match (true) {
            str_ends_with($path, '.blade.php') => 'blade',
            str_ends_with($path, '.php') => 'php',
            str_ends_with($path, '.tsx') => 'tsx',
            str_ends_with($path, '.ts') => 'ts',
            str_ends_with($path, '.md') => 'md',
            default => throw new InvalidArgumentException("Source path [{$path}] has an extension that is not allowed."),
        };
    }
}
