import { http } from '@inertiajs/react';

let registered = false;

/**
 * Registers global HTTP handlers once. Registering twice (for example after a
 * hot reload) would stack duplicated handlers, hence the guard.
 */
export function registerHttpInterceptors(): void {
    if (registered) {
        return;
    }

    registered = true;

    http.onRequest((config) => ({
        ...config,
        headers: { ...config.headers, 'X-Example-Client': 'inertia-examples' },
    }));

    http.onError((error) => {
        console.warn(`[inertia http] ${error.code}: ${error.message}`);
    });
}
