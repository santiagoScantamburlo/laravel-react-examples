import DeferredPropsController from '@/actions/App/Http/Controllers/Examples/DeferredPropsController';
import ExamplesController from '@/actions/App/Http/Controllers/Examples/ExamplesController';
import DocsExamplesController from '@/actions/App/Http/Controllers/Examples/DocsExamplesController';
import ErrorHandlingController from '@/actions/App/Http/Controllers/Examples/ErrorHandlingController';
import FlashController from '@/actions/App/Http/Controllers/Examples/FlashController';
import FormsController from '@/actions/App/Http/Controllers/Examples/FormsController';
import InfiniteScrollController from '@/actions/App/Http/Controllers/Examples/InfiniteScrollController';
import InstantVisitsController from '@/actions/App/Http/Controllers/Examples/InstantVisitsController';
import LayoutPropsController from '@/actions/App/Http/Controllers/Examples/LayoutPropsController';
import LinksController from '@/actions/App/Http/Controllers/Examples/LinksController';
import MergePropsController from '@/actions/App/Http/Controllers/Examples/MergePropsController';
import OncePropsController from '@/actions/App/Http/Controllers/Examples/OncePropsController';
import OptimisticUpdatesController from '@/actions/App/Http/Controllers/Examples/OptimisticUpdatesController';
import PartialReloadsController from '@/actions/App/Http/Controllers/Examples/PartialReloadsController';
import PollingController from '@/actions/App/Http/Controllers/Examples/PollingController';
import PrefetchingController from '@/actions/App/Http/Controllers/Examples/PrefetchingController';
import RememberStateController from '@/actions/App/Http/Controllers/Examples/RememberStateController';
import ScrollManagementController from '@/actions/App/Http/Controllers/Examples/ScrollManagementController';
import SharedPropsController from '@/actions/App/Http/Controllers/Examples/SharedPropsController';
import UploadsController from '@/actions/App/Http/Controllers/Examples/UploadsController';
import UseHttpController from '@/actions/App/Http/Controllers/Examples/UseHttpController';
import ValidationController from '@/actions/App/Http/Controllers/Examples/ValidationController';
import type { BreadcrumbItem } from '@/types';
import type { ExampleCatalogEntry } from '@/types/examples';

export const examplesCatalog: ExampleCatalogEntry[] = [
    {
        slug: 'links-and-visits',
        title: 'Links y visitas',
        description:
            'Link, router.visit/get/post, cancelación, eventos globales y barra de progreso.',
        href: LinksController.show(),
        group: 'Navigation',
    },
    {
        slug: 'partial-reloads',
        title: 'Partial reloads',
        description: 'only/except/reset, Inertia::optional y WhenVisible.',
        href: PartialReloadsController.show(),
        group: 'Navigation',
    },
    {
        slug: 'deferred-props',
        title: 'Deferred props',
        description: 'Inertia::defer con grupos, Deferred y rescue.',
        href: DeferredPropsController.show(),
        group: 'Navigation',
    },
    {
        slug: 'forms-component',
        title: 'Formularios: <Form>',
        description:
            'Componente Form con Wayfinder, slot props, reset y transform.',
        href: FormsController.component(),
        group: 'Forms',
    },
    {
        slug: 'forms-use-form',
        title: 'Formularios: useForm',
        description:
            'Hook useForm: data, errors, progress, transform y remember.',
        href: FormsController.useForm(),
        group: 'Forms',
    },
    {
        slug: 'forms-validation',
        title: 'Validación y precognition',
        description: 'Error bags, validación en vivo con precognition.',
        href: ValidationController.show(),
        group: 'Forms',
    },
    {
        slug: 'file-uploads',
        title: 'Subida de archivos',
        description:
            'Progreso de subida, multipart automático y validación de archivos.',
        href: UploadsController.show(),
        group: 'Forms',
    },
    {
        slug: 'shared-props',
        title: 'Props compartidas',
        description:
            'HandleInertiaRequests::share, always, optional, usePage y tipado.',
        href: SharedPropsController.show(),
        group: 'Props',
    },
    {
        slug: 'once-props',
        title: 'Once props',
        description:
            'Inertia::once y shareOnce: props que viajan una sola vez.',
        href: OncePropsController.show(),
        group: 'Props',
    },
    {
        slug: 'flash-data',
        title: 'Flash data',
        description: 'Inertia::flash, evento flash y toasts con sonner.',
        href: FlashController.show(),
        group: 'Props',
    },
    {
        slug: 'layout-props',
        title: 'Layout props',
        description: 'Page.layout estático, setLayoutProps y resetLayoutProps.',
        href: LayoutPropsController.show(),
        group: 'Props',
    },
    {
        slug: 'polling',
        title: 'Polling',
        description: 'usePoll: start/stop, only y modos.',
        href: PollingController.show(),
        group: 'Listings',
    },
    {
        slug: 'prefetching',
        title: 'Prefetching',
        description: 'Link prefetch, cacheFor, cacheTags y router.prefetch.',
        href: PrefetchingController.show(),
        group: 'Listings',
    },
    {
        slug: 'instant-visits',
        title: 'Instant visits',
        description:
            'Link instant con pageProps: la página cambia antes de la respuesta.',
        href: InstantVisitsController.show(),
        group: 'Listings',
    },
    {
        slug: 'infinite-scroll',
        title: 'Infinite scroll',
        description: 'Inertia::scroll + InfiniteScroll, modo manual.',
        href: InfiniteScrollController.show(),
        group: 'Listings',
    },
    {
        slug: 'merge-props',
        title: 'Merge props',
        description: 'merge, matchOn, prepend, deepMerge y reset.',
        href: MergePropsController.show(),
        group: 'Listings',
    },
    {
        slug: 'optimistic-updates',
        title: 'Optimistic updates',
        description:
            'router.optimistic con rollback y helpers de props en cliente.',
        href: OptimisticUpdatesController.show(),
        group: 'Interactive',
    },
    {
        slug: 'use-http',
        title: 'useHttp',
        description: 'Requests JSON sin navegación e interceptores.',
        href: UseHttpController.show(),
        group: 'Interactive',
    },
    {
        slug: 'remember-and-history',
        title: 'Remember e historial',
        description: 'useRemember, encryptHistory y clearHistory.',
        href: RememberStateController.show(),
        group: 'Interactive',
    },
    {
        slug: 'scroll-management',
        title: 'Scroll',
        description: 'preserveScroll, scroll regions y preserveFragment.',
        href: ScrollManagementController.show(),
        group: 'Interactive',
    },
    {
        slug: 'error-handling',
        title: 'Manejo de errores',
        description:
            'handleExceptionsUsing, httpException y Inertia::location.',
        href: ErrorHandlingController.show(),
        group: 'Platform',
    },
    {
        slug: 'head-and-titles',
        title: 'Head y títulos',
        description: 'Head, callback title y x-inertia::head.',
        href: DocsExamplesController.headAndTitles(),
        group: 'Platform',
    },
    {
        slug: 'wayfinder',
        title: 'Wayfinder',
        description: 'Rutas y acciones tipadas, .form() y query params.',
        href: DocsExamplesController.wayfinder(),
        group: 'Platform',
    },
    {
        slug: 'ssr',
        title: 'SSR',
        description: 'Server side rendering con @inertiajs/vite y WhenMounted.',
        href: DocsExamplesController.ssr(),
        group: 'Platform',
    },
    {
        slug: 'testing',
        title: 'Testing',
        description: 'assertInertia, reloadOnly y loadDeferredProps.',
        href: DocsExamplesController.testing(),
        group: 'Platform',
    },
    {
        slug: 'edge-cases',
        title: 'Edge cases',
        description: 'Catálogo de edge cases documentados.',
        href: DocsExamplesController.edgeCases(),
        group: 'Docs',
    },
];

export function examplesBreadcrumbs(slug: string): BreadcrumbItem[] {
    const entry = examplesCatalog.find((candidate) => candidate.slug === slug);

    return [
        { title: 'Inertia examples', href: ExamplesController.index() },
        ...(entry ? [{ title: entry.title, href: entry.href }] : []),
    ];
}
