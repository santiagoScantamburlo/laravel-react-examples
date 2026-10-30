<?php

use App\Http\Controllers\Examples\DeferredPropsController;
use App\Http\Controllers\Examples\DocsExamplesController;
use App\Http\Controllers\Examples\ErrorHandlingController;
use App\Http\Controllers\Examples\ExamplesController;
use App\Http\Controllers\Examples\FlashController;
use App\Http\Controllers\Examples\FormsController;
use App\Http\Controllers\Examples\InfiniteScrollController;
use App\Http\Controllers\Examples\InstantVisitsController;
use App\Http\Controllers\Examples\LayoutPropsController;
use App\Http\Controllers\Examples\LinksController;
use App\Http\Controllers\Examples\MergePropsController;
use App\Http\Controllers\Examples\OncePropsController;
use App\Http\Controllers\Examples\OptimisticUpdatesController;
use App\Http\Controllers\Examples\PartialReloadsController;
use App\Http\Controllers\Examples\PollingController;
use App\Http\Controllers\Examples\PrefetchingController;
use App\Http\Controllers\Examples\RememberStateController;
use App\Http\Controllers\Examples\ScrollManagementController;
use App\Http\Controllers\Examples\SharedPropsController;
use App\Http\Controllers\Examples\UploadsController;
use App\Http\Controllers\Examples\UseHttpController;
use App\Http\Controllers\Examples\ValidationController;
use Illuminate\Foundation\Http\Middleware\HandlePrecognitiveRequests;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->prefix('examples')->name('examples.')->group(function () {
    Route::get('/', [ExamplesController::class, 'index'])->name('index');

    // Navigation
    Route::get('links-and-visits', [LinksController::class, 'show'])->name('links-and-visits');
    Route::match(['post', 'put', 'delete'], 'links-and-visits/action', [LinksController::class, 'action'])->name('links-and-visits.action');
    Route::get('partial-reloads', [PartialReloadsController::class, 'show'])->name('partial-reloads');
    Route::get('deferred-props', [DeferredPropsController::class, 'show'])->name('deferred-props');

    // Forms
    Route::get('forms-component', [FormsController::class, 'component'])->name('forms-component');
    Route::post('forms-component', [FormsController::class, 'storeComponent'])->name('forms-component.store');
    Route::get('forms-use-form', [FormsController::class, 'useForm'])->name('forms-use-form');
    Route::post('forms-use-form', [FormsController::class, 'storeUseForm'])->name('forms-use-form.store');
    Route::get('forms-validation', [ValidationController::class, 'show'])->name('forms-validation');
    Route::post('forms-validation/bags/{bag}', [ValidationController::class, 'storeBag'])
        ->whereIn('bag', ['formA', 'formB'])
        ->name('forms-validation.bag');
    Route::post('forms-validation/precognitive', [ValidationController::class, 'storePrecognitive'])
        ->middleware(HandlePrecognitiveRequests::class)
        ->name('forms-validation.precognitive');
    Route::get('file-uploads', [UploadsController::class, 'show'])->name('file-uploads');
    Route::post('file-uploads', [UploadsController::class, 'store'])
        ->middleware(HandlePrecognitiveRequests::class)
        ->name('file-uploads.store');

    // Props, flash and layouts
    Route::get('shared-props', [SharedPropsController::class, 'show'])->name('shared-props');
    Route::get('once-props', [OncePropsController::class, 'show'])->name('once-props');
    Route::get('flash-data', [FlashController::class, 'show'])->name('flash-data');
    Route::post('flash/send', [FlashController::class, 'send'])->name('flash.send');
    Route::get('layout-props', [LayoutPropsController::class, 'show'])->name('layout-props');

    // Listings
    Route::get('polling', [PollingController::class, 'show'])->name('polling');
    Route::get('prefetching', [PrefetchingController::class, 'show'])->name('prefetching');
    Route::get('prefetching/{note}', [PrefetchingController::class, 'detail'])->name('prefetching.detail');
    Route::get('instant-visits', [InstantVisitsController::class, 'show'])->name('instant-visits');
    Route::get('infinite-scroll', [InfiniteScrollController::class, 'show'])->name('infinite-scroll');
    Route::get('merge-props', [MergePropsController::class, 'show'])->name('merge-props');

    // Interactive
    Route::get('optimistic-updates', [OptimisticUpdatesController::class, 'show'])->name('optimistic-updates');
    Route::post('notes/{note}/like', [OptimisticUpdatesController::class, 'like'])->name('notes.like');
    Route::get('use-http', [UseHttpController::class, 'show'])->name('use-http');
    Route::post('use-http/echo', [UseHttpController::class, 'echo'])->name('use-http.echo');
    Route::get('remember-and-history', [RememberStateController::class, 'show'])->name('remember-and-history');
    Route::post('remember-and-history/clear', [RememberStateController::class, 'clear'])->name('remember-and-history.clear');
    Route::get('scroll-management', [ScrollManagementController::class, 'show'])->name('scroll-management');
    Route::post('scroll-management/touch', [ScrollManagementController::class, 'touch'])->name('scroll-management.touch');
    Route::get('scroll-management/fragment', [ScrollManagementController::class, 'fragment'])->name('scroll-management.fragment');

    // Errors, head, wayfinder, SSR, testing, edge cases
    Route::get('error-handling', [ErrorHandlingController::class, 'show'])->name('error-handling');
    Route::get('error-handling/boom', [ErrorHandlingController::class, 'boom'])->name('error-handling.boom');
    Route::get('error-handling/missing', [ErrorHandlingController::class, 'missing'])->name('error-handling.missing');
    Route::get('error-handling/expired', [ErrorHandlingController::class, 'expired'])->name('error-handling.expired');
    Route::get('error-handling/external', [ErrorHandlingController::class, 'external'])->name('error-handling.external');
    Route::get('head-and-titles', [DocsExamplesController::class, 'headAndTitles'])->name('head-and-titles');
    Route::get('wayfinder', [DocsExamplesController::class, 'wayfinder'])->name('wayfinder');
    Route::get('ssr', [DocsExamplesController::class, 'ssr'])->name('ssr');
    Route::get('testing', [DocsExamplesController::class, 'testing'])->name('testing');
    Route::get('edge-cases', [DocsExamplesController::class, 'edgeCases'])->name('edge-cases');
});
