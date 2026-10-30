# Catálogo de edge cases de Inertia v3 + React + Laravel

Catálogo de edge cases detectados al construir el showcase en `/examples`. Es solo documentación: todavía no se implementan como ejemplos. Versiones verificadas: `@inertiajs/react` 3.9.1, `inertiajs/inertia-laravel` 3.5.2, Laravel 13.

## Setup y build

### [EC-01] Componente renderizado sin archivo .tsx

- **Área**: setup
- **Síntoma**: Error "Unable to locate file in Vite manifest" al cargar la página.
- **Causa**: `resources/views/app.blade.php` hace `@vite("resources/js/pages/{$page['component']}.tsx")`: cada componente necesita su archivo físico.
- **API/versión involucrada**: Inertia::render + Vite + blade
- **Mitigación**: Crear el archivo `.tsx` antes de renderizar; dejar `testing.ensure_pages_exist` en `true` para que los tests detecten typos.
- **Estado**: solo documentado

### [EC-02] Mayúsculas/minúsculas del nombre de página

- **Área**: setup
- **Síntoma**: Funciona en macOS/Windows y falla en Linux (producción/CI) con "component not found".
- **Causa**: Los sistemas de archivos de macOS/Windows ignoran mayúsculas; Linux no.
- **API/versión involucrada**: Inertia::render, resolución de páginas
- **Mitigación**: Usar siempre el mismo casing que el archivo (kebab-case en este repo) y correr los tests en Linux/CI.
- **Estado**: solo documentado

### [EC-03] Wayfinder desactualizado tras renombrar un controlador

- **Área**: setup
- **Síntoma**: Errores de TypeScript o imports rotos a `@/actions/...` luego de renombrar o mover un controlador.
- **Causa**: Los archivos de `resources/js/actions|routes` están en `.gitignore` y se generan; no se regeneran solos fuera de `vite dev`.
- **API/versión involucrada**: @laravel/vite-plugin-wayfinder, `php artisan wayfinder:generate`
- **Mitigación**: Correr `php artisan wayfinder:generate` (o `npm run dev`) tras cambiar rutas/controladores y antes de `types:check`/`build` en CI.
- **Estado**: solo documentado

### [EC-04] `vp check` con denyWarnings frena el código de ejemplo

- **Área**: setup
- **Síntoma**: `npm run check` falla por variables sin usar, promesas sin manejar o `any` implícito en un snippet.
- **Causa**: `vite.config.ts` define `lint.options.denyWarnings: true` y `typeAware: true`.
- **API/versión involucrada**: vite-plus (`vp check`)
- **Mitigación**: Prefijar con `void`, manejar la promesa o eliminar lo no usado; no desactivar la regla globalmente.
- **Estado**: solo documentado

### [EC-05] Cambios de frontend que no se ven

- **Área**: setup
- **Síntoma**: La UI no refleja el cambio o aparece "Unable to locate file in Vite manifest" en producción.
- **Causa**: El build en `public/build` está desactualizado respecto de las fuentes.
- **API/versión involucrada**: Vite
- **Mitigación**: Correr `npm run build` (o `npm run dev`) después de agregar páginas o componentes.
- **Estado**: solo documentado

### [EC-06] Entradas SSR duplicadas o faltantes

- **Área**: setup
- **Síntoma**: Con `build:ssr` no se genera el bundle esperado en `bootstrap/ssr`.
- **Causa**: `@inertiajs/vite` autodetecta el entry SSR; si se crea un `ssr.tsx` propio puede contradecir la detección.
- **API/versión involucrada**: @inertiajs/vite, `npm run build:ssr`
- **Mitigación**: No crear `ssr.tsx` salvo necesidad real y verificar el bundle tras el build.
- **Estado**: solo documentado

## Índice y navegación general (index)

### [EC-07] `isCurrentOrParentUrl` con prefijos de URL

- **Área**: index
- **Síntoma**: Dos ítems del sub-nav aparecen activos a la vez cuando una URL es prefijo de otra.
- **Causa**: `useCurrentUrl().isCurrentOrParentUrl` compara con `startsWith`.
- **API/versión involucrada**: `resources/js/hooks/use-current-url.ts`
- **Mitigación**: Usar `isCurrentUrl` para rutas hermanas o nombrar las URLs sin prefijos compartidos.
- **Estado**: solo documentado

### [EC-08] `prefetch` en todos los links del sub-nav

- **Área**: index
- **Síntoma**: Se disparan muchas requests al pasar el mouse por el menú.
- **Causa**: Cada `Link prefetch` precarga su destino al hacer hover.
- **API/versión involucrada**: Link `prefetch`
- **Mitigación**: Aceptable con `hover`; evitar `mount` en menús largos.
- **Estado**: cubierto por examples/prefetching

## Links y visitas (links-and-visits)

### [EC-09] `href` string vs UrlMethodPair de Wayfinder

- **Área**: links-and-visits
- **Síntoma**: Un `<Link href={action.post()}>` usa POST sin que se escriba `method`, pero con un string hay que declararlo; mezclarlos confunde.
- **Causa**: `Wayfinder` devuelve `{ url, method }`, y `Link` lo interpreta como UrlMethodPair.
- **API/versión involucrada**: Link `href`, Wayfinder
- **Mitigación**: Elegir una convención: pasar siempre el objeto de Wayfinder y no repetir `method`.
- **Estado**: cubierto por examples/links-and-visits

### [EC-10] `<Link method="post">` sin `as="button"`

- **Área**: links-and-visits
- **Síntoma**: Un enlace `<a>` que ejecuta una mutación: se puede abrir en nueva pestaña, es rastreado y no es accesible como acción.
- **Causa**: Por defecto `Link` renderiza `<a>`.
- **API/versión involucrada**: Link `as`
- **Mitigación**: Usar `as="button"` para métodos distintos de GET.
- **Estado**: cubierto por examples/links-and-visits

### [EC-11] Doble submit por clicks repetidos

- **Área**: links-and-visits
- **Síntoma**: Se crean registros duplicados al clickear dos veces rápido.
- **Causa**: Nada bloquea el segundo request mientras el primero está en vuelo.
- **API/versión involucrada**: `processing` de useForm/Form, `disableWhileProcessing`
- **Mitigación**: Deshabilitar el botón con `processing` o usar `disableWhileProcessing`; en el servidor, idempotencia o unique constraints.
- **Estado**: cubierto por examples/forms-component

### [EC-12] `preserveState` mantiene estado viejo al cambiar de recurso

- **Área**: links-and-visits
- **Síntoma**: Al navegar entre dos detalles del mismo componente, un formulario conserva los valores del anterior.
- **Causa**: `preserveState: true` reutiliza la instancia del componente y su estado local.
- **API/versión involucrada**: Visit option `preserveState`
- **Mitigación**: Usar una `key` por recurso en el componente o no preservar el estado al cambiar de entidad.
- **Estado**: solo documentado

### [EC-13] `replace` y la pila del historial

- **Área**: links-and-visits
- **Síntoma**: El botón Atrás salta pasos inesperados o "no vuelve" a la pantalla anterior.
- **Causa**: `replace: true` reemplaza la entrada actual en vez de agregar una nueva.
- **API/versión involucrada**: Visit option `replace`
- **Mitigación**: Usarlo solo para refinamientos (filtros, tabs), no para navegaciones principales.
- **Estado**: cubierto por examples/links-and-visits

### [EC-14] Visitas `async` que llegan fuera de orden

- **Área**: links-and-visits
- **Síntoma**: Se ve el resultado de una búsqueda vieja después de la nueva.
- **Causa**: Las visitas asíncronas no cancelan a las anteriores como las sincrónicas.
- **API/versión involucrada**: Visit option `async`
- **Mitigación**: Cancelar con `router.cancelAll({ async: true })` o ignorar respuestas obsoletas; debounce en el input.
- **Estado**: cubierto por examples/links-and-visits

### [EC-15] `router.cancelAll()` cancela más de lo esperado

- **Área**: links-and-visits
- **Síntoma**: Al cancelar una visita lenta también se cancelan prefetch o polls en vuelo.
- **Causa**: `cancelAll` acepta flags `async`, `prefetch` y `sync` y por defecto los incluye a todos.
- **API/versión involucrada**: `router.cancelAll()` (reemplaza a `router.cancel()` de v1/v2)
- **Mitigación**: Pasar las opciones (`{ async: false, prefetch: false }`) o usar el `cancelToken`/`onCancelToken` de la visita puntual.
- **Estado**: cubierto por examples/links-and-visits

### [EC-16] PUT/PATCH/DELETE respondidos con 302

- **Área**: links-and-visits
- **Síntoma**: Tras un `PUT` el navegador repite el método y falla con 405 en la redirección.
- **Causa**: Una redirección 302 conserva el método en algunos clientes; Inertia necesita 303.
- **API/versión involucrada**: Inertia middleware (convierte 302→303 para PUT/PATCH/DELETE)
- **Mitigación**: Mantener `HandleInertiaRequests` activo y devolver redirects de Laravel (`back()`, `to_route`); no usar respuestas redirect manuales sin 303.
- **Estado**: cubierto por examples/links-and-visits

### [EC-17] `preserveUrl` desincroniza `page.url` del navegador

- **Área**: links-and-visits
- **Síntoma**: La barra de direcciones no coincide con la ubicación lógica de la página.
- **Causa**: `preserveUrl` actualiza props sin tocar la URL.
- **API/versión involucrada**: Visit option `preserveUrl`
- **Mitigación**: Usarlo solo cuando la URL realmente no representa el estado (infinite scroll); documentar el caso.
- **Estado**: solo documentado

### [EC-18] Barra de progreso en visitas muy rápidas o `async`

- **Área**: links-and-visits
- **Síntoma**: No aparece o parpadea al navegar.
- **Causa**: El progreso tiene `delay` y las visitas `async` no lo muestran por defecto.
- **API/versión involucrada**: `createInertiaApp({ progress })`, `showProgress`
- **Mitigación**: Ajustar `progress.delay` y `showProgress` según el tipo de visita.
- **Estado**: solo documentado

## Partial reloads (partial-reloads)

### [EC-19] `only` descarta props que el layout necesitaba

- **Área**: partial-reloads
- **Síntoma**: Después de `reload({ only: [...] })` el layout muestra datos vacíos.
- **Causa**: Con `only` el servidor omite el resto de las props; si la del layout no se pide y no es `always`, queda con el valor anterior y puede mostrarse desactualizada.
- **API/versión involucrada**: Visit options `only`/`except`
- **Mitigación**: Incluir en `only` las props del layout o marcarlas con `Inertia::always`.
- **Estado**: cubierto por examples/partial-reloads

### [EC-20] `Inertia::optional` nunca resuelta en la carga inicial

- **Área**: partial-reloads
- **Síntoma**: La prop es `undefined` y la UI rompe al leerla.
- **Causa**: Las props optional no se envían hasta que se piden con `only`.
- **API/versión involucrada**: `Inertia::optional()` (reemplaza a `Inertia::lazy()`)
- **Mitigación**: Tipar como opcional (`?`) y renderizar un estado vacío/skeleton.
- **Estado**: cubierto por examples/partial-reloads

### [EC-21] `Inertia::always` ignora `except`

- **Área**: partial-reloads
- **Síntoma**: Una prop pesada marcada `always` viaja incluso cuando se la excluye.
- **Causa**: `always` se incluye siempre, aun en partial reloads.
- **API/versión involucrada**: `Inertia::always()`
- **Mitigación**: Reservar `always` para datos baratos y necesarios (auth, flags).
- **Estado**: cubierto por examples/shared-props

### [EC-22] `WhenVisible` no dispara dentro de un contenedor con scroll propio

- **Área**: partial-reloads
- **Síntoma**: El bloque queda en fallback para siempre.
- **Causa**: El observador usa el viewport por defecto, no el contenedor desplazable.
- **API/versión involucrada**: `WhenVisible` `buffer`/`as`
- **Mitigación**: Ajustar el contenedor/`buffer` o usar `router.reload` manual desde un IntersectionObserver propio.
- **Estado**: cubierto por examples/partial-reloads

### [EC-23] `reset` sin `merge`

- **Área**: partial-reloads
- **Síntoma**: `reset: [...]` no tiene efecto visible.
- **Causa**: `reset` solo afecta props con estrategia de merge.
- **API/versión involucrada**: Visit option `reset`, `Inertia::merge`
- **Mitigación**: Usarlo únicamente con props merge.
- **Estado**: cubierto por examples/merge-props

### [EC-24] Partial reload a un componente distinto

- **Área**: partial-reloads
- **Síntoma**: Se pide `only` pero llega la página completa.
- **Causa**: El header de componente parcial debe coincidir con el componente actual; si no, el servidor responde todo.
- **API/versión involucrada**: Header `X-Inertia-Partial-Component`
- **Mitigación**: Hacer reloads solo sobre la página actual; para otra página usar una visita completa.
- **Estado**: solo documentado

### [EC-25] Closures que ejecutan consultas aunque no se pidan

- **Área**: partial-reloads
- **Síntoma**: Consultas pesadas corren en cada request.
- **Causa**: Pasar un valor ya calculado (no closure) lo evalúa siempre.
- **API/versión involucrada**: Props como closure / `optional`
- **Mitigación**: Envolver en `fn () =>` para que solo se evalúe cuando se necesita.
- **Estado**: cubierto por examples/partial-reloads

## Deferred props (deferred-props)

### [EC-26] `<Deferred>` sin `fallback`

- **Área**: deferred-props
- **Síntoma**: Pantalla en blanco o error de tipos mientras llega la prop.
- **Causa**: `fallback` es obligatorio en el componente.
- **API/versión involucrada**: `<Deferred fallback>`
- **Mitigación**: Siempre pasar un skeleton; las guías del proyecto piden estado vacío animado.
- **Estado**: cubierto por examples/deferred-props

### [EC-27] Prop deferida usada por el layout

- **Área**: deferred-props
- **Síntoma**: El layout lee `undefined` durante la primera pintura.
- **Causa**: Las props deferidas llegan en una segunda request.
- **API/versión involucrada**: `Inertia::defer`
- **Mitigación**: No depender de ellas en layouts; usar `Deferred`/optional chaining.
- **Estado**: cubierto por examples/deferred-props

### [EC-28] Grupos que generan N requests

- **Área**: deferred-props
- **Síntoma**: Muchas props con grupos distintos hacen muchas requests paralelas.
- **Causa**: Cada grupo se pide aparte.
- **API/versión involucrada**: `Inertia::defer($cb, $group)`
- **Mitigación**: Agrupar props que se resuelven juntas bajo el mismo nombre de grupo.
- **Estado**: cubierto por examples/deferred-props

### [EC-29] Excepción dentro del callback deferido sin `rescue`

- **Área**: deferred-props
- **Síntoma**: La segunda request falla con 500 y toda la carga diferida se rompe.
- **Causa**: Sin `rescue`, la excepción se propaga.
- **API/versión involucrada**: `Inertia::defer(..., rescue: true)`, `<Deferred rescue>`
- **Mitigación**: Usar `rescue: true` y una UI de rescate; reportar la excepción.
- **Estado**: cubierto por examples/deferred-props

### [EC-30] Deferred + SSR

- **Área**: deferred-props
- **Síntoma**: El HTML del servidor trae solo el fallback.
- **Causa**: El SSR renderiza la primera respuesta, que no incluye las props diferidas.
- **API/versión involucrada**: `Deferred` + SSR
- **Mitigación**: Aceptarlo (es el comportamiento esperado) y cuidar que el fallback sea útil para SEO.
- **Estado**: solo documentado

### [EC-31] Deferred combinada con merge

- **Área**: deferred-props
- **Síntoma**: Cada carga diferida duplica o reemplaza datos de forma inesperada.
- **Causa**: Las props diferidas pueden marcar estrategia de merge y se aplican al llegar.
- **API/versión involucrada**: `Inertia::defer` + `merge`
- **Mitigación**: Definir `matchOn` y probar el orden de llegada.
- **Estado**: solo documentado

## Formulario con <Form> (forms-component)

### [EC-32] Nombres con punto y arrays

- **Área**: forms-component
- **Síntoma**: `name="author.name"` llega anidado y `name="tags[]"` como lista; los errores usan notación con punto.
- **Causa**: `Form` convierte los nombres a datos anidados.
- **API/versión involucrada**: `<Form>` + validación Laravel
- **Mitigación**: Alinear las reglas (`author.name`, `tags.*`) con los nombres y leer `errors["author.name"]`.
- **Estado**: solo documentado

### [EC-33] `transform` corre en cada submit

- **Área**: forms-component
- **Síntoma**: Transformaciones costosas o con efectos se repiten, y el input visible no cambia.
- **Causa**: `transform` se aplica al enviar, no modifica el estado del formulario.
- **API/versión involucrada**: `<Form transform>`
- **Mitigación**: Mantener la función pura y barata.
- **Estado**: cubierto por examples/forms-component

### [EC-34] `resetOnSuccess` tras un error de red

- **Área**: forms-component
- **Síntoma**: Se esperaba conservar los datos y se borran, o al revés.
- **Causa**: `resetOnSuccess` solo corre en éxito; ante un error de red no hay éxito.
- **API/versión involucrada**: `resetOnSuccess`/`resetOnError`
- **Mitigación**: Probar los tres casos (éxito, validación, red) y elegir `resetOnError` explícitamente.
- **Estado**: cubierto por examples/forms-component

### [EC-35] Errores que persisten al navegar

- **Área**: forms-component
- **Síntoma**: Un error de validación aparece en una pantalla distinta o tras volver.
- **Causa**: Los errores viajan en `page.props.errors` y se mantienen con `preserveErrors`/`preserveState`.
- **API/versión involucrada**: Visit option `preserveErrors`
- **Mitigación**: No preservar errores salvo que sea intencional; limpiarlos con `clearErrors`.
- **Estado**: solo documentado

### [EC-36] Inputs no controlados y `defaultValue`

- **Área**: forms-component
- **Síntoma**: Al cambiar la entidad editada, el input no se actualiza.
- **Causa**: Los inputs de `Form` son no controlados.
- **API/versión involucrada**: `<Form>` con `defaultValue`
- **Mitigación**: Usar `key` por entidad o `setDefaultsOnSuccess`.
- **Estado**: cubierto por examples/forms-component

### [EC-37] `disableWhileProcessing` y el foco

- **Área**: forms-component
- **Síntoma**: El submit deshabilita campos y se pierde el foco.
- **Causa**: Los elementos deshabilitados no mantienen foco.
- **API/versión involucrada**: `disableWhileProcessing`
- **Mitigación**: Preferir deshabilitar solo el botón con `processing`.
- **Estado**: cubierto por examples/forms-component

### [EC-38] `useFormContext` fuera de un `<Form>`

- **Área**: forms-component
- **Síntoma**: Devuelve `undefined` y el componente rompe.
- **Causa**: El contexto solo existe dentro de un `<Form>`.
- **API/versión involucrada**: `useFormContext`
- **Mitigación**: Manejar el caso `undefined` (como en el ejemplo).
- **Estado**: cubierto por examples/forms-component

## Formulario con useForm (forms-use-form)

### [EC-39] Objeto no serializable en `useForm`

- **Área**: forms-use-form
- **Síntoma**: Funciones o clases en `data` se pierden o rompen `remember`.
- **Causa**: Los datos deben ser serializables (JSON/File).
- **API/versión involucrada**: `useForm`
- **Mitigación**: Guardar solo datos planos.
- **Estado**: solo documentado

### [EC-40] Clave de `remember` compartida

- **Área**: forms-use-form
- **Síntoma**: Dos formularios con la misma clave comparten estado.
- **Causa**: La clave identifica la entrada en el historial.
- **API/versión involucrada**: `useForm("key", data)`
- **Mitigación**: Usar claves únicas por formulario y por entidad.
- **Estado**: cubierto por examples/forms-use-form

### [EC-41] Campos sensibles recordados

- **Área**: forms-use-form
- **Síntoma**: Contraseñas aparecen en el historial del navegador.
- **Causa**: `useForm` con clave persiste todo lo que no excluyas.
- **API/versión involucrada**: `dontRemember(...)`
- **Mitigación**: Excluir campos sensibles y activar `encryptHistory` si hace falta.
- **Estado**: cubierto por examples/forms-use-form

### [EC-42] `transform` llamado en cada render

- **Área**: forms-use-form
- **Síntoma**: Se registra un callback nuevo por render.
- **Causa**: `form.transform()` guarda el último callback; llamarlo en render es válido pero redundante.
- **API/versión involucrada**: `form.transform`
- **Mitigación**: Definirlo con useEffect/useMemo si resulta costoso.
- **Estado**: solo documentado

### [EC-43] `recentlySuccessful` y su duración

- **Área**: forms-use-form
- **Síntoma**: El mensaje de éxito desaparece a los 2s o no desaparece.
- **Causa**: Es un estado temporal con duración fija por defecto.
- **API/versión involucrada**: `recentlySuccessful`
- **Mitigación**: Si se necesita otra duración, manejar un estado propio con timeout.
- **Estado**: cubierto por examples/forms-use-form

### [EC-44] `reset()` no limpia errores

- **Área**: forms-use-form
- **Síntoma**: Los errores siguen visibles tras `reset`.
- **Causa**: `reset` restaura datos, no errores.
- **API/versión involucrada**: `reset` vs `resetAndClearErrors`
- **Mitigación**: Usar `resetAndClearErrors()` cuando se quiera ambos.
- **Estado**: cubierto por examples/forms-use-form

### [EC-45] `setData` con callback usa estado previo

- **Área**: forms-use-form
- **Síntoma**: Actualizaciones consecutivas pisan el valor.
- **Causa**: `setData(key, value)` no usa estado previo salvo que se use la forma funcional.
- **API/versión involucrada**: `setData(fn)`
- **Mitigación**: Usar `setData((prev) => ...)` para derivar del valor anterior.
- **Estado**: solo documentado

## Validación y precognition (forms-validation)

### [EC-46] `errorBag` necesario con dos formularios

- **Área**: forms-validation
- **Síntoma**: Un error del formulario A aparece en el B.
- **Causa**: Ambos escriben en `errors.title` si no se separan bolsas.
- **API/versión involucrada**: `errorBag`, `validateWithBag`
- **Mitigación**: Usar bolsas distintas en cliente y servidor.
- **Estado**: cubierto por examples/forms-validation

### [EC-47] Precognition sin el middleware

- **Área**: forms-validation
- **Síntoma**: Se ejecuta la acción de verdad y se escribe en la DB al "validar".
- **Causa**: Sin `HandlePrecognitiveRequests` la ruta no corta tras validar.
- **API/versión involucrada**: `HandlePrecognitiveRequests`
- **Mitigación**: Registrar el middleware en la ruta y probar que no persiste.
- **Estado**: cubierto por examples/forms-validation

### [EC-48] `validateFiles` en cada tecla

- **Área**: forms-validation
- **Síntoma**: Se suben archivos repetidas veces durante la validación.
- **Causa**: La validación de archivos envía los archivos al servidor.
- **API/versión involucrada**: `validateFiles()`/`withoutFileValidation()`
- **Mitigación**: Dejar la validación de archivos desactivada hasta el submit.
- **Estado**: cubierto por examples/forms-validation

### [EC-49] Mensajes múltiples por campo

- **Área**: forms-validation
- **Síntoma**: Solo se ve el primer error.
- **Causa**: Inertia devuelve el primer mensaje por campo por defecto.
- **API/versión involucrada**: `withAllErrors()`
- **Mitigación**: Activar `withAllErrors` si se quiere la lista completa.
- **Estado**: solo documentado

### [EC-50] Precognition y reglas con efectos laterales

- **Área**: forms-validation
- **Síntoma**: Reglas `unique`/`exists` consultan en cada blur.
- **Causa**: Cada validación ejecuta las reglas del servidor.
- **API/versión involucrada**: Precognition
- **Mitigación**: Debounce con `setValidationTimeout` y limitar el campo con `validate("campo")`.
- **Estado**: cubierto por examples/forms-validation

### [EC-51] Errores 422 con Accept: json

- **Área**: forms-validation
- **Síntoma**: Un request fetch/useHttp sin cabecera Accept recibe redirect en vez de JSON.
- **Causa**: Laravel redirige en validaciones que no esperan JSON.
- **API/versión involucrada**: Validación Laravel
- **Mitigación**: Enviar `Accept: application/json` o usar `useHttp`.
- **Estado**: cubierto por examples/use-http

### [EC-52] Autorización en Form Request

- **Área**: forms-validation
- **Síntoma**: Un `authorize()` falso devuelve 403 en vez de errores de campo.
- **Causa**: Es un error HTTP, no de validación.
- **API/versión involucrada**: FormRequest
- **Mitigación**: Manejar 403 con la página de errores.
- **Estado**: cubierto por examples/error-handling

## Subida de archivos (file-uploads)

### [EC-53] `progress` es null hasta el primer evento

- **Área**: file-uploads
- **Síntoma**: La barra no aparece al inicio o parpadea.
- **Causa**: El objeto se crea con el primer evento de progreso.
- **API/versión involucrada**: `progress`
- **Mitigación**: Tratar `null` como 0 y mostrar estado "iniciando".
- **Estado**: cubierto por examples/file-uploads

### [EC-54] Booleanos que llegan como "1"/"0" con FormData

- **Área**: file-uploads
- **Síntoma**: Un checkbox llega como cadena.
- **Causa**: Con `forceFormData` todo es string.
- **API/versión involucrada**: `forceFormData`
- **Mitigación**: Castear en el servidor (`boolean` rule).
- **Estado**: solo documentado

### [EC-55] `PUT` con multipart

- **Área**: file-uploads
- **Síntoma**: Los archivos no llegan en un PUT.
- **Causa**: PHP no procesa multipart en PUT.
- **API/versión involucrada**: Method spoofing `_method`
- **Mitigación**: Enviar POST con `_method=put`.
- **Estado**: solo documentado

### [EC-56] `post_max_size` / `upload_max_filesize` excedido

- **Área**: file-uploads
- **Síntoma**: Respuesta 413 o request vacío, sin errores de validación.
- **Causa**: El servidor corta antes de Laravel.
- **API/versión involucrada**: php.ini, nginx `client_max_body_size`
- **Mitigación**: Alinear límites del servidor con la regla `max` y manejar el 413 en el cliente.
- **Estado**: cubierto por examples/file-uploads

### [EC-57] Input `file` no se resetea con `reset()`

- **Área**: file-uploads
- **Síntoma**: El nombre del archivo sigue visible.
- **Causa**: Los inputs file no son controlados.
- **API/versión involucrada**: `reset`, `key`
- **Mitigación**: Cambiar la `key` del input o resetear el `<form>` DOM.
- **Estado**: solo documentado

### [EC-58] Archivos grandes y timeouts

- **Área**: file-uploads
- **Síntoma**: La subida falla a mitad de camino.
- **Causa**: Límites de tiempo del servidor o del proxy.
- **API/versión involucrada**: Config del servidor
- **Mitigación**: Subida directa a almacenamiento (presigned URLs) para archivos grandes.
- **Estado**: solo documentado

### [EC-59] `mimes` vs extensión

- **Área**: file-uploads
- **Síntoma**: Un `.php` renombrado a `.jpg` pasa si solo se mira la extensión.
- **Causa**: `mimes` valida contenido MIME deducido, no la extensión declarada.
- **API/versión involucrada**: Regla `mimes`
- **Mitigación**: Mantener `mimes` (no confiar en el nombre) y no servir uploads con ejecución habilitada.
- **Estado**: cubierto por examples/file-uploads

## Props compartidas (shared-props)

### [EC-60] Prop compartida pesada en cada request

- **Área**: shared-props
- **Síntoma**: Todas las respuestas se vuelven lentas.
- **Causa**: `share` se evalúa siempre.
- **API/versión involucrada**: `HandleInertiaRequests::share`
- **Mitigación**: Usar closures, `optional` o `shareOnce`.
- **Estado**: cubierto por examples/shared-props

### [EC-61] `auth.user` es null para invitados

- **Área**: shared-props
- **Síntoma**: Componentes que asumen usuario fallan al cerrar sesión o en páginas públicas.
- **Causa**: El tipo `Auth.user` del repo no es nullable.
- **API/versión involucrada**: `resources/js/types/auth.ts`
- **Mitigación**: Hacerlo nullable y revisar los componentes, o mantener todo el showcase detrás de `auth`.
- **Estado**: solo documentado

### [EC-62] `share` en un provider antes de resolver el usuario

- **Área**: shared-props
- **Síntoma**: `Inertia::share("user", Auth::user())` devuelve null.
- **Causa**: El middleware de sesión aún no corrió.
- **API/versión involucrada**: `Inertia::share`
- **Mitigación**: Usar closures: `Inertia::share("user", fn () => Auth::user())`.
- **Estado**: solo documentado

### [EC-63] Colisión entre prop compartida y de página

- **Área**: shared-props
- **Síntoma**: La prop de página pisa la compartida (o al revés) sin aviso.
- **Causa**: Se mezclan en el mismo nivel.
- **API/versión involucrada**: `share` + `render`
- **Mitigación**: Namespacear las compartidas (`auth.user`, `app.name`).
- **Estado**: cubierto por examples/shared-props

### [EC-64] Exponer datos sensibles

- **Área**: shared-props
- **Síntoma**: Se filtran campos del modelo (`password`, tokens).
- **Causa**: Las props se serializan completas al HTML.
- **API/versión involucrada**: `$request->user()`
- **Mitigación**: Usar `$hidden`, resources o seleccionar columnas.
- **Estado**: solo documentado

### [EC-65] Props compartidas y errores de tipado

- **Área**: shared-props
- **Síntoma**: TypeScript no conoce una prop compartida nueva.
- **Causa**: Hay que declararla en el module augmentation.
- **API/versión involucrada**: `InertiaConfig.sharedPageProps`
- **Mitigación**: Actualizar `resources/js/types/global.d.ts`.
- **Estado**: cubierto por examples/shared-props

## Once props (once-props)

### [EC-66] TTL expirado durante una visita instantánea

- **Área**: once-props
- **Síntoma**: Se muestran datos viejos un instante.
- **Causa**: El cliente recuerda el valor hasta expirar.
- **API/versión involucrada**: `->until()`
- **Mitigación**: Ajustar TTL según volatilidad.
- **Estado**: cubierto por examples/once-props

### [EC-67] Once prop pisada por un prefetch

- **Área**: once-props
- **Síntoma**: Un prefetch consume la prop y la visita real no la recibe.
- **Causa**: Los once props se reclaman al prefetchear.
- **API/versión involucrada**: `Inertia::once` + prefetch
- **Mitigación**: Verificar con pruebas manuales; usar `->as()` con claves estables.
- **Estado**: cubierto por examples/once-props

### [EC-68] Once props y recarga completa (F5)

- **Área**: once-props
- **Síntoma**: El valor se recalcula tras F5.
- **Causa**: El cliente solo recuerda en memoria/historial de sesión.
- **API/versión involucrada**: `onceProps`
- **Mitigación**: Esperarlo; es el comportamiento normal.
- **Estado**: cubierto por examples/once-props

### [EC-69] Once prop dependiente del usuario

- **Área**: once-props
- **Síntoma**: Un usuario nuevo ve datos del anterior.
- **Causa**: El valor se recuerda en el cliente tras logout/login sin recarga.
- **API/versión involucrada**: `->as()`
- **Mitigación**: Incluir el id de usuario en la clave o forzar recarga al cambiar de sesión.
- **Estado**: solo documentado

### [EC-70] `shareOnce` registrado en cada request

- **Área**: once-props
- **Síntoma**: Se vuelve a declarar y consume tiempo.
- **Causa**: Es un registro, no una caché del servidor.
- **API/versión involucrada**: `Inertia::shareOnce`
- **Mitigación**: Cachear el cálculo en el servidor si es caro.
- **Estado**: cubierto por examples/once-props

## Flash data (flash-data)

### [EC-71] Flash perdido con `Inertia::location`

- **Área**: flash-data
- **Síntoma**: El toast no aparece tras un redirect externo.
- **Causa**: La respuesta 409 hace una navegación completa fuera de Inertia.
- **API/versión involucrada**: `Inertia::location`
- **Mitigación**: Usar redirect normal si se necesita flash.
- **Estado**: cubierto por examples/error-handling

### [EC-72] Dos flashes en una visita

- **Área**: flash-data
- **Síntoma**: Solo se ve uno.
- **Causa**: Una clave pisa a la otra si es la misma.
- **API/versión involucrada**: `Inertia::flash`
- **Mitigación**: Usar claves distintas o un arreglo (como el ejemplo).
- **Estado**: cubierto por examples/flash-data

### [EC-73] Flash con visitas `async`

- **Área**: flash-data
- **Síntoma**: El flash llega a la visita equivocada.
- **Causa**: El flash se asocia a la siguiente respuesta.
- **API/versión involucrada**: `async`
- **Mitigación**: Evitar visitas concurrentes que dependan de flash.
- **Estado**: solo documentado

### [EC-74] `pullFlashed` consume el valor

- **Área**: flash-data
- **Síntoma**: Una segunda lectura devuelve vacío.
- **Causa**: `pullFlashed` elimina lo flasheado.
- **API/versión involucrada**: `getFlashed`/`pullFlashed`
- **Mitigación**: Usar `getFlashed` para solo lectura.
- **Estado**: solo documentado

### [EC-75] Flash no persiste en el historial

- **Área**: flash-data
- **Síntoma**: Al volver con Atrás el toast no aparece.
- **Causa**: El flash no se guarda en el estado del historial.
- **API/versión involucrada**: `page.flash`
- **Mitigación**: Es intencional; no usar flash para datos que deban restaurarse.
- **Estado**: cubierto por examples/flash-data

### [EC-76] Evento `flash` y múltiples toasters

- **Área**: flash-data
- **Síntoma**: Se muestran toasts duplicados.
- **Causa**: Cada listener recibe el evento.
- **API/versión involucrada**: `router.on("flash")`
- **Mitigación**: Registrar el hook una sola vez (en el Toaster).
- **Estado**: cubierto por examples/flash-data

## Layout props (layout-props)

### [EC-77] `setLayoutProps` en render

- **Área**: layout-props
- **Síntoma**: Loop de renders o advertencias.
- **Causa**: Se actualiza un store durante el render.
- **API/versión involucrada**: `setLayoutProps`
- **Mitigación**: Llamarlo en efectos o handlers.
- **Estado**: cubierto por examples/layout-props

### [EC-78] Props dinámicos que no se resetean

- **Área**: layout-props
- **Síntoma**: El breadcrumb de la página anterior se queda.
- **Causa**: Los props dinámicos se resetean al navegar salvo con `preserveState`.
- **API/versión involucrada**: `resetLayoutProps`
- **Mitigación**: Llamar `resetLayoutProps()` explícitamente si hay `preserveState`.
- **Estado**: cubierto por examples/layout-props

### [EC-79] Array de layouts y distribución de props

- **Área**: layout-props
- **Síntoma**: Un prop llega a un layout que no lo esperaba.
- **Causa**: Los props sin nombre se reparten entre capas.
- **API/versión involucrada**: `Page.layout` nombrado
- **Mitigación**: Usar layouts con nombre para apuntar a cada capa.
- **Estado**: solo documentado

### [EC-80] `useLayoutProps` no existe

- **Área**: layout-props
- **Síntoma**: El import falla.
- **Causa**: En @inertiajs/react 3.9 solo existen `setLayoutProps`/`resetLayoutProps`.
- **API/versión involucrada**: Exports de @inertiajs/react
- **Mitigación**: Leer los props como props del componente de layout.
- **Estado**: solo documentado

## Polling (polling)

### [EC-81] Polling activo en pestaña en background

- **Área**: polling
- **Síntoma**: Se consumen recursos sin que nadie mire.
- **Causa**: Por defecto el polling continúa o se estrangula.
- **API/versión involucrada**: `background: "pause"`
- **Mitigación**: Elegir `pause` según el caso.
- **Estado**: cubierto por examples/polling

### [EC-82] `mode: "overlap"` apila requests

- **Área**: polling
- **Síntoma**: Respuestas lentas se solapan.
- **Causa**: Cada tick dispara una request nueva.
- **API/versión involucrada**: `PollOptions.mode`
- **Mitigación**: Usar `cancel` o `rest`.
- **Estado**: solo documentado

### [EC-83] Polling con sesión expirada

- **Área**: polling
- **Síntoma**: Loop de 419/401.
- **Causa**: El poll reintenta sin parar.
- **API/versión involucrada**: `usePoll`, `stop()`
- **Mitigación**: Detener en `onError`/`httpException`.
- **Estado**: solo documentado

### [EC-84] Polling sin `only`

- **Área**: polling
- **Síntoma**: Se trae la página completa.
- **Causa**: Sin `only` es un reload completo.
- **API/versión involucrada**: `usePoll` options
- **Mitigación**: Siempre `only`.
- **Estado**: cubierto por examples/polling

### [EC-85] Poll que sobrevive al desmontar

- **Área**: polling
- **Síntoma**: Requests tras salir de la página.
- **Causa**: El hook limpia al desmontar, pero `router.poll` manual no.
- **API/versión involucrada**: `router.poll` (devuelve destroy)
- **Mitigación**: Llamar `destroy` en el cleanup.
- **Estado**: solo documentado

## Prefetching (prefetching)

### [EC-86] `prefetch="mount"` en listas largas

- **Área**: prefetching
- **Síntoma**: Cientos de requests al cargar.
- **Causa**: Cada link prefetchea al montarse.
- **API/versión involucrada**: Link `prefetch`
- **Mitigación**: Usar `hover` en listas.
- **Estado**: cubierto por examples/prefetching

### [EC-87] Caché obsoleto tras un POST

- **Área**: prefetching
- **Síntoma**: El detalle muestra datos anteriores.
- **Causa**: El caché vive `cacheFor`.
- **API/versión involucrada**: `invalidateCacheTags`, `flushByCacheTags`
- **Mitigación**: Etiquetar con `cacheTags` e invalidar tras mutar.
- **Estado**: cubierto por examples/prefetching

### [EC-88] Prefetch de rutas con datos por usuario

- **Área**: prefetching
- **Síntoma**: Datos de un usuario visibles para otro tras cambiar sesión.
- **Causa**: El caché del cliente persiste en la pestaña.
- **API/versión involucrada**: `flushAll`
- **Mitigación**: Limpiar el caché en logout.
- **Estado**: solo documentado

### [EC-89] `cacheFor` como string vs número

- **Área**: prefetching
- **Síntoma**: `"30s"` vs `30000`.
- **Causa**: Acepta ambos formatos.
- **API/versión involucrada**: `CacheForOption`
- **Mitigación**: Elegir uno y mantener la convención.
- **Estado**: cubierto por examples/prefetching

### [EC-90] Prefetch y GETs con efectos secundarios

- **Área**: prefetching
- **Síntoma**: Un GET que escribe se ejecuta al pasar el mouse.
- **Causa**: El prefetch ejecuta el GET.
- **API/versión involucrada**: Link `prefetch`
- **Mitigación**: Los GET deben ser seguros.
- **Estado**: solo documentado

## Instant visits (instant-visits)

### [EC-91] `instant` sin prefetch previo

- **Área**: instant-visits
- **Síntoma**: Se ve la página con `pageProps` incompletos.
- **Causa**: Se renderiza el destino con lo que haya.
- **API/versión involucrada**: Link `instant`
- **Mitigación**: Proveer `pageProps` mínimos y skeletons.
- **Estado**: cubierto por examples/instant-visits

### [EC-92] `pageProps` que miente respecto del servidor

- **Área**: instant-visits
- **Síntoma**: Parpadeo cuando llegan los datos reales.
- **Causa**: Los `pageProps` son una suposición.
- **API/versión involucrada**: `pageProps`
- **Mitigación**: Usar datos que ya vinieron del servidor.
- **Estado**: cubierto por examples/instant-visits

### [EC-93] Instant + once props

- **Área**: instant-visits
- **Síntoma**: Un once prop no está disponible aún.
- **Causa**: Se conservan los once props actuales.
- **API/versión involucrada**: `instant`, `once`
- **Mitigación**: Verificar claves `->as()`.
- **Estado**: solo documentado

### [EC-94] `component` mal escrito

- **Área**: instant-visits
- **Síntoma**: La página instantánea no aparece o falla.
- **Causa**: El nombre debe resolverse como página.
- **API/versión involucrada**: Link `component`
- **Mitigación**: Usar el nombre exacto de la página.
- **Estado**: cubierto por examples/instant-visits

## Infinite scroll (infinite-scroll)

### [EC-95] Duplicados sin `matchOn`

- **Área**: infinite-scroll
- **Síntoma**: Ítems repetidos al insertar registros.
- **Causa**: El merge es por posición.
- **API/versión involucrada**: `matchOn("id")`
- **Mitigación**: Declararlo en el servidor.
- **Estado**: cubierto por examples/merge-props

### [EC-96] Cambio de filtro sin `reset`

- **Área**: infinite-scroll
- **Síntoma**: La lista mezcla resultados del filtro anterior.
- **Causa**: Se hace merge sobre lo existente.
- **API/versión involucrada**: `reset`
- **Mitigación**: Resetear al cambiar filtros.
- **Estado**: cubierto por examples/merge-props

### [EC-97] Paginación offset con inserciones

- **Área**: infinite-scroll
- **Síntoma**: Se saltan o repiten ítems.
- **Causa**: Offset cambia mientras se insertan filas.
- **API/versión involucrada**: `paginate` vs `cursorPaginate`
- **Mitigación**: Usar cursor pagination.
- **Estado**: solo documentado

### [EC-98] `preserveUrl` y deep-link a la página N

- **Área**: infinite-scroll
- **Síntoma**: Compartir la URL no lleva a la misma posición.
- **Causa**: La URL no refleja la página cargada.
- **API/versión involucrada**: `<InfiniteScroll preserveUrl>`
- **Mitigación**: Dejarlo en `false` si se necesita deep-link.
- **Estado**: solo documentado

### [EC-99] `reverse` + `autoScroll` en un chat

- **Área**: infinite-scroll
- **Síntoma**: Salta el scroll al cargar historial.
- **Causa**: Se inserta contenido arriba.
- **API/versión involucrada**: `reverse`, `autoScroll`
- **Mitigación**: Probar en contenedores propios.
- **Estado**: solo documentado

### [EC-100] Merge de prop deferida

- **Área**: infinite-scroll
- **Síntoma**: La primera carga es vacía.
- **Causa**: Combina defer y merge.
- **API/versión involucrada**: `defer` + `scroll`
- **Mitigación**: Mostrar skeleton.
- **Estado**: solo documentado

### [EC-101] `manualAfter` y contenedor sin altura

- **Área**: infinite-scroll
- **Síntoma**: Dispara cargas continuas.
- **Causa**: Sin altura la zona final siempre está visible.
- **API/versión involucrada**: `manualAfter`
- **Mitigación**: Dar altura al contenedor.
- **Estado**: cubierto por examples/infinite-scroll

## Merge props (merge-props)

### [EC-102] `deepMerge` sobre arreglos

- **Área**: merge-props
- **Síntoma**: Se concatenan arreglos anidados de forma inesperada.
- **Causa**: La estrategia profunda combina claves recursivamente.
- **API/versión involucrada**: `Inertia::deepMerge`
- **Mitigación**: Usar `matchOn` o `merge` simple.
- **Estado**: cubierto por examples/merge-props

### [EC-103] Merge no aplica en carga completa

- **Área**: merge-props
- **Síntoma**: La prop se reemplaza en una visita normal.
- **Causa**: Merge solo aplica en partial reloads.
- **API/versión involucrada**: `Inertia::merge`
- **Mitigación**: Entender que una visita nueva reinicia.
- **Estado**: cubierto por examples/merge-props

### [EC-104] Orden `prepend` vs `append`

- **Área**: merge-props
- **Síntoma**: Los nuevos ítems aparecen del lado incorrecto.
- **Causa**: Cada prop define su dirección.
- **API/versión involucrada**: `->prepend()`
- **Mitigación**: Declarar explícito.
- **Estado**: cubierto por examples/merge-props

## Optimistic updates (optimistic-updates)

### [EC-105] Rollback cuando el servidor responde 422

- **Área**: optimistic-updates
- **Síntoma**: El valor vuelve al anterior.
- **Causa**: Un error revierte la UI.
- **API/versión involucrada**: `router.optimistic`
- **Mitigación**: Mostrar el error.
- **Estado**: cubierto por examples/optimistic-updates

### [EC-106] Dos updates optimistas concurrentes

- **Área**: optimistic-updates
- **Síntoma**: Estado final inconsistente.
- **Causa**: Se aplican en cola sobre el estado actual.
- **API/versión involucrada**: `router.optimistic`
- **Mitigación**: Serializar o deshabilitar el botón.
- **Estado**: cubierto por examples/optimistic-updates

### [EC-107] `replaceProp` pisado por el servidor

- **Área**: optimistic-updates
- **Síntoma**: El cambio local desaparece al llegar la respuesta.
- **Causa**: El servidor reemplaza la prop completa.
- **API/versión involucrada**: `router.replaceProp`
- **Mitigación**: Usarlo solo para estado puramente cliente.
- **Estado**: cubierto por examples/optimistic-updates

### [EC-108] Optimista sobre prop deferida

- **Área**: optimistic-updates
- **Síntoma**: La prop aún no existe.
- **Causa**: No hay valor base.
- **API/versión involucrada**: `defer` + `optimistic`
- **Mitigación**: Esperar a que cargue.
- **Estado**: solo documentado

## useHttp (use-http)

### [EC-109] Endpoint que devuelve un redirect Inertia

- **Área**: use-http
- **Síntoma**: La respuesta no es JSON y falla el parseo.
- **Causa**: Un redirect/HTML llega al cliente HTTP.
- **API/versión involucrada**: `useHttp`
- **Mitigación**: Responder JSON explícito.
- **Estado**: cubierto por examples/use-http

### [EC-110] 422 fuera de `page.props.errors`

- **Área**: use-http
- **Síntoma**: Los errores no están en la página.
- **Causa**: `useHttp` mantiene sus propios errores.
- **API/versión involucrada**: `useHttp().errors`
- **Mitigación**: Leerlos del hook.
- **Estado**: cubierto por examples/use-http

### [EC-111] Interceptores registrados dos veces con HMR

- **Área**: use-http
- **Síntoma**: Cabeceras duplicadas.
- **Causa**: El módulo se reevalúa.
- **API/versión involucrada**: `http.onRequest`
- **Mitigación**: Usar una guarda (como `http-interceptors.ts`).
- **Estado**: cubierto por examples/use-http

### [EC-112] `HttpCancelledError` tratado como error real

- **Área**: use-http
- **Síntoma**: Se muestra un error al cancelar.
- **Causa**: Cancelar lanza un error propio.
- **API/versión involucrada**: `HttpCancelledError`
- **Mitigación**: Ignorarlo en el handler.
- **Estado**: solo documentado

### [EC-113] Promesa rechazada sin catch

- **Área**: use-http
- **Síntoma**: `unhandledrejection` en consola.
- **Causa**: `post()` devuelve promesa que rechaza en error.
- **API/versión involucrada**: `useHttp`
- **Mitigación**: `.catch()` o try/await.
- **Estado**: cubierto por examples/use-http

## Remember e historial (remember-and-history)

### [EC-114] `useRemember` con la misma key en dos componentes

- **Área**: remember-and-history
- **Síntoma**: Comparten estado.
- **Causa**: La key identifica la entrada.
- **API/versión involucrada**: `useRemember(value, key)`
- **Mitigación**: Keys únicas.
- **Estado**: cubierto por examples/remember-and-history

### [EC-115] Datos sensibles sin `encryptHistory`

- **Área**: remember-and-history
- **Síntoma**: Quedan legibles en el historial del navegador.
- **Causa**: El historial se guarda en claro.
- **API/versión involucrada**: `Inertia::encryptHistory`
- **Mitigación**: Activarlo y llamar `clearHistory` en logout.
- **Estado**: cubierto por examples/remember-and-history

### [EC-116] `clearHistory` en logout

- **Área**: remember-and-history
- **Síntoma**: Tras salir, Atrás muestra datos privados.
- **Causa**: El historial local persiste.
- **API/versión involucrada**: `Inertia::clearHistory`
- **Mitigación**: Invocarlo al cerrar sesión.
- **Estado**: cubierto por examples/remember-and-history

### [EC-117] Historial cifrado sin `window.crypto`

- **Área**: remember-and-history
- **Síntoma**: Falla en contextos no seguros (HTTP).
- **Causa**: Requiere `crypto.subtle`.
- **API/versión involucrada**: `encryptHistory`
- **Mitigación**: Usar HTTPS.
- **Estado**: solo documentado

### [EC-118] Cuota del historial

- **Área**: remember-and-history
- **Síntoma**: Navegar guarda demasiado y falla.
- **Causa**: El History API tiene límites.
- **API/versión involucrada**: Evento `historyQuotaExceeded`
- **Mitigación**: Reducir lo recordado.
- **Estado**: solo documentado

## Scroll (scroll-management)

### [EC-119] `preserveScroll` con contenedores anidados

- **Área**: scroll-management
- **Síntoma**: Solo uno conserva su posición.
- **Causa**: Las regiones requieren `scroll-region`.
- **API/versión involucrada**: `scroll-region`
- **Mitigación**: Marcar cada contenedor.
- **Estado**: cubierto por examples/scroll-management

### [EC-120] Restauración con contenido deferido

- **Área**: scroll-management
- **Síntoma**: Salta porque cambia la altura.
- **Causa**: Se restaura antes de que lleguen los datos.
- **API/versión involucrada**: `Deferred`
- **Mitigación**: Reservar altura en el fallback.
- **Estado**: solo documentado

### [EC-121] `preserveFragment` y los anchors

- **Área**: scroll-management
- **Síntoma**: El hash se pierde tras un redirect.
- **Causa**: El fragmento no viaja al servidor.
- **API/versión involucrada**: `Inertia::preserveFragment`
- **Mitigación**: Usarlo en el redirect.
- **Estado**: cubierto por examples/scroll-management

### [EC-122] Scroll al tope en cada visita

- **Área**: scroll-management
- **Síntoma**: Cada navegación sube.
- **Causa**: Es el default.
- **API/versión involucrada**: `preserveScroll`
- **Mitigación**: Activarlo en acciones in-page.
- **Estado**: cubierto por examples/scroll-management

## Manejo de errores (error-handling)

### [EC-123] `handleExceptionsUsing` global afecta también JSON

- **Área**: error-handling
- **Síntoma**: Un cliente API recibe HTML.
- **Causa**: El callback aplica a todas las excepciones.
- **API/versión involucrada**: `Inertia::handleExceptionsUsing`
- **Mitigación**: Salir temprano si `expectsJson()` (como en AppServiceProvider).
- **Estado**: cubierto por examples/error-handling

### [EC-124] 419 por sesión expirada

- **Área**: error-handling
- **Síntoma**: Los formularios fallan tras mucho tiempo.
- **Causa**: Caduca el token CSRF.
- **API/versión involucrada**: 419 + `errors/show`
- **Mitigación**: Mostrar mensaje y recargar.
- **Estado**: cubierto por examples/error-handling

### [EC-125] CSRF tras un deploy

- **Área**: error-handling
- **Síntoma**: Usuarios con página vieja reciben 419.
- **Causa**: Cambió la sesión/versión.
- **API/versión involucrada**: `version()`
- **Mitigación**: Manejar y recargar.
- **Estado**: solo documentado

### [EC-126] `version()` desactualizada fuerza full reload

- **Área**: error-handling
- **Síntoma**: Se pierde el estado local.
- **Causa**: Inertia detecta nuevo build y responde 409.
- **API/versión involucrada**: Asset versioning
- **Mitigación**: Es lo esperado; comunicar.
- **Estado**: solo documentado

### [EC-127] `Inertia::location` y el flash

- **Área**: error-handling
- **Síntoma**: Se pierde el flash.
- **Causa**: Navegación completa.
- **API/versión involucrada**: `Inertia::location`
- **Mitigación**: Evitar flash allí.
- **Estado**: cubierto por examples/error-handling

### [EC-128] `httpException` vs `networkError`

- **Área**: error-handling
- **Síntoma**: Eventos con nombres viejos no disparan.
- **Causa**: Renombrados en v3 (`invalid`, `exception`).
- **API/versión involucrada**: `router.on`
- **Mitigación**: Usar los nombres nuevos.
- **Estado**: cubierto por examples/error-handling

### [EC-129] Error 500 en modo debug

- **Área**: error-handling
- **Síntoma**: Se ve la página de Laravel/modal.
- **Causa**: El handler lo omite con `app.debug`.
- **API/versión involucrada**: `handleExceptionsUsing`
- **Mitigación**: Probar con debug apagado.
- **Estado**: cubierto por examples/error-handling

### [EC-130] Página de error sin layout

- **Área**: error-handling
- **Síntoma**: No hay navegación.
- **Causa**: `errors/*` se renderiza sin layout.
- **API/versión involucrada**: `createInertiaApp layout`
- **Mitigación**: Agregar layout si se desea.
- **Estado**: cubierto por examples/error-handling

## Head y títulos (head-and-titles)

### [EC-131] `<Head>` duplicados

- **Área**: head-and-titles
- **Síntoma**: Se acumulan metas.
- **Causa**: Varios componentes definen la misma.
- **API/versión involucrada**: `<Head>`
- **Mitigación**: Usar `head-key`.
- **Estado**: cubierto por examples/head-and-titles

### [EC-132] Título solo en el cliente

- **Área**: head-and-titles
- **Síntoma**: Crawlers ven el título genérico.
- **Causa**: Sin SSR el `<title>` se actualiza con JS.
- **API/versión involucrada**: SSR
- **Mitigación**: Activar SSR.
- **Estado**: solo documentado

### [EC-133] Callback `title` y títulos vacíos

- **Área**: head-and-titles
- **Síntoma**: Solo el nombre de la app.
- **Causa**: El callback recibe vacío.
- **API/versión involucrada**: `createInertiaApp title`
- **Mitigación**: Siempre pasar título.
- **Estado**: cubierto por examples/head-and-titles

## Wayfinder (wayfinder)

### [EC-134] `.form()` solo con `formVariants: true`

- **Área**: wayfinder
- **Síntoma**: No existe `.form()`.
- **Causa**: Es opción del plugin.
- **API/versión involucrada**: `wayfinder({ formVariants: true })`
- **Mitigación**: Activarlo en `vite.config.ts`.
- **Estado**: cubierto por examples/wayfinder

### [EC-135] Parámetros de ruta en objeto o array

- **Área**: wayfinder
- **Síntoma**: Error de tipos.
- **Causa**: Acepta objeto, array o valor.
- **API/versión involucrada**: Wayfinder args
- **Mitigación**: Usar el objeto.
- **Estado**: cubierto por examples/wayfinder

### [EC-136] Query strings y arrays

- **Área**: wayfinder
- **Síntoma**: Formato inesperado de arrays.
- **Causa**: `queryParams` serializa a su manera.
- **API/versión involucrada**: `query`/`mergeQuery`
- **Mitigación**: Probar.
- **Estado**: solo documentado

### [EC-137] Rutas con nombre con guiones

- **Área**: wayfinder
- **Síntoma**: Nombres de export extraños.
- **Causa**: Se transforman a camelCase.
- **API/versión involucrada**: `@/routes`
- **Mitigación**: Usar acciones por controlador.
- **Estado**: solo documentado

## SSR (ssr)

### [EC-138] `window`/`document` en el primer render

- **Área**: ssr
- **Síntoma**: `ReferenceError` en servidor.
- **Causa**: No existen en Node.
- **API/versión involucrada**: `<WhenMounted>`
- **Mitigación**: Envolver o usar `useEffect`.
- **Estado**: cubierto por examples/ssr

### [EC-139] Mismatch de hidratación

- **Área**: ssr
- **Síntoma**: Advertencias y parpadeos.
- **Causa**: `Math.random()` o fechas distintas.
- **API/versión involucrada**: React hydration
- **Mitigación**: Evitar valores no deterministas en el render.
- **Estado**: solo documentado

### [EC-140] `ssr.enabled` sin bundle en producción

- **Área**: ssr
- **Síntoma**: Errores de conexión o fallback.
- **Causa**: Falta compilar/arrancar el servidor SSR.
- **API/versión involucrada**: `config/inertia.php`
- **Mitigación**: `npm run build:ssr` y proceso Node.
- **Estado**: solo documentado

### [EC-141] Props no serializables

- **Área**: ssr
- **Síntoma**: Falla la serialización.
- **Causa**: El SSR requiere JSON.
- **API/versión involucrada**: SSR
- **Mitigación**: Props planas.
- **Estado**: solo documentado

### [EC-142] `disableSsr`/`withoutSsr` por ruta

- **Área**: ssr
- **Síntoma**: Páginas que no deberían renderizar en servidor lo hacen.
- **Causa**: Config global.
- **API/versión involucrada**: `Inertia::disableSsr`
- **Mitigación**: Usar por ruta.
- **Estado**: cubierto por examples/ssr

## Testing (testing)

### [EC-143] `ensure_pages_exist` y typos

- **Área**: testing
- **Síntoma**: Un test pasa aunque el componente no exista.
- **Causa**: Si está desactivado no se verifica.
- **API/versión involucrada**: `config/inertia.php`
- **Mitigación**: Mantener `true`.
- **Estado**: cubierto por examples/testing

### [EC-144] Props diferidas no cargan en tests

- **Área**: testing
- **Síntoma**: `has()` falla.
- **Causa**: Hay que resolverlas.
- **API/versión involucrada**: `loadDeferredProps`
- **Mitigación**: Usarlo en la aserción.
- **Estado**: cubierto por examples/testing

### [EC-145] Sleep en callbacks

- **Área**: testing
- **Síntoma**: Tests lentos.
- **Causa**: Los ejemplos usan `Sleep`.
- **API/versión involucrada**: `Sleep::fake()`
- **Mitigación**: Fakearlo en los tests.
- **Estado**: solo documentado

### [EC-146] Tests de `SourceFiles` fuera de Feature

- **Área**: testing
- **Síntoma**: `base_path()` no existe.
- **Causa**: `tests/Pest.php` solo extiende TestCase en Feature.
- **API/versión involucrada**: Pest config
- **Mitigación**: Ubicarlos en `tests/Feature`.
- **Estado**: solo documentado

## Migración desde v1/v2 a v3

### [EC-147] `Inertia::lazy()` eliminado

- **Área**: migration
- **Síntoma**: Error de método inexistente.
- **Causa**: Se removió en v3.
- **API/versión involucrada**: `Inertia::optional()`
- **Mitigación**: Reemplazar.
- **Estado**: solo documentado

### [EC-148] Axios removido

- **Área**: migration
- **Síntoma**: Imports de axios fallan o interceptores no funcionan.
- **Causa**: v3 trae su cliente XHR.
- **API/versión involucrada**: `http.onRequest`, `http.setClient`
- **Mitigación**: Instalar axios y usar adaptador o migrar a `http`.
- **Estado**: solo documentado

### [EC-149] `router.cancel()` renombrado

- **Área**: migration
- **Síntoma**: No existe.
- **Causa**: Ahora `cancelAll()`.
- **API/versión involucrada**: `router.cancelAll`
- **Mitigación**: Actualizar.
- **Estado**: solo documentado

### [EC-150] Eventos `invalid`/`exception` renombrados

- **Área**: migration
- **Síntoma**: Listeners nunca disparan.
- **Causa**: Ahora `httpException`/`networkError`.
- **API/versión involucrada**: `router.on`
- **Mitigación**: Renombrar.
- **Estado**: solo documentado

### [EC-151] Namespace `future` eliminado

- **Área**: migration
- **Síntoma**: Config ignorada.
- **Causa**: Opciones v2 ahora siempre activas.
- **API/versión involucrada**: `createInertiaApp`
- **Mitigación**: Borrar la clave.
- **Estado**: solo documentado

## Catálogo de edge cases (edge-cases)

### [EC-152] Catálogo desactualizado

- **Área**: edge-cases
- **Síntoma**: El catálogo no refleja la versión instalada.
- **Causa**: Las APIs cambian.
- **API/versión involucrada**: Docs
- **Mitigación**: Revisar al actualizar paquetes.
- **Estado**: cubierto por examples/edge-cases
