<?php

namespace Tests\Concerns;

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Http\Request;
use Illuminate\Testing\TestResponse;

trait MakesInertiaRequests
{
    /**
     * GET como visita Inertia (JSON crudo del page object, con deferredProps,
     * onceProps, mergeProps, scrollProps, etc.).
     *
     * @param  array<string, string>  $headers
     */
    protected function inertiaRequest(string $url, array $headers = []): TestResponse
    {
        $response = $this->withHeaders($this->inertiaHeaders($headers))->get($url);

        $this->flushHeaders();

        return $response;
    }

    /**
     * @param  array<string, string>  $extra
     * @return array<string, string>
     */
    protected function inertiaHeaders(array $extra = []): array
    {
        $version = (string) app(HandleInertiaRequests::class)->version(Request::create('/'));

        return ['X-Inertia' => 'true', 'X-Inertia-Version' => $version, ...$extra];
    }
}
