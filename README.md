# CREUP Template

Plantilla base para futuros proyectos web de CREUP. Está pensada como punto de partida ligero con Nuxt 4, Nuxt UI v4, Tailwind CSS v4 y una estructura preparada para crecer sin arrastrar servicios que cada proyecto quizá no necesite.

## Qué incluye

- Shell de aplicación con `app/app.vue`, `app/layouts/default.vue`, cabecera, contenido principal y pie.
- Nuxt UI configurado en español y con colores de marca CREUP.
- Tailwind CSS v4 mediante el plugin oficial de Vite.
- Fuentes base con `@nuxt/fonts` y colecciones de iconos locales con `@nuxt/icon`.
- Página inicial mínima para validar layout, estilos y modo de color.
- Página de error personalizada (401, 403, 404 y 5xx) con metadatos `noindex`, que nunca muestra el detalle interno del error.
- Pantalla de carga para las rutas que se renderizan solo en el cliente (`app/spa-loading-template.html`).
- Aviso de versión nueva cuando se despliega mientras la página está abierta.
- Saltos accesibles a navegación y contenido principal.
- Tema con contraste AA: texto atenuado y colores de estado más oscuros, y anillo de foco sólido en todos los componentes.
- Lint con ESLint, formato con oxfmt, typecheck estricto, `pnpm verify` y CI en GitHub Actions.

## Stack

- Nuxt 4 + Nitro
- Nuxt UI v4 + Tailwind CSS v4
- `@nuxt/fonts`
- `@nuxt/icon`
- `@nuxt/a11y`
- ESLint + oxfmt

## Estructura relevante

- `app/app.vue`: configuración global, plantilla de título, locale español de Nuxt UI, favicon y montaje de layouts.
- `app/app.config.ts`: colores Nuxt UI, anillos de foco y ajustes visuales compartidos.
- `app/assets/css/main.css`: tema Tailwind, tokens de marca y reglas globales de movimiento.
- `app/layouts/default.vue`: shell principal con enlaces de salto accesibles.
- `app/components/AppHeader.vue`: cabecera con imagotipo adaptable a modo claro/oscuro.
- `app/components/AppFooter.vue`: pie con descripción corta y redes sociales.
- `app/error.vue`: estado de error con estructura visual consistente.
- `app/spa-loading-template.html`: pantalla de carga de las rutas con `ssr: false`.
- `app/plugins/new-version.client.ts`: aviso para recargar cuando hay una versión nueva.
- `scripts/verify.mjs`: `pnpm verify`, las comprobaciones en paralelo.
- `.github/workflows/verify.yml`: CI con `pnpm verify` y `pnpm build`.
- `AGENTS.md`: instrucciones de trabajo para agentes en esta plantilla (`CLAUDE.md` remite a él).

## Fuera de alcance

La plantilla no incorpora base de datos, autenticación, CMS, administración, i18n multiidioma, analítica, colas, Redis, APIs externas ni despliegue Docker. Añade esos servicios solo cuando el proyecto que nace de la plantilla los necesite.

## Comandos

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm format
pnpm format:check
pnpm verify
```

## Validación recomendada

Antes de entregar cambios en un proyecto basado en esta plantilla, ejecuta:

```sh
pnpm verify
pnpm build
```

`pnpm verify` prepara Nuxt y después ejecuta en paralelo el typecheck, el lint y la comprobación de formato.

`pnpm peers check` puede mostrar avisos de paquetes del ecosistema ESLint que todavía no declaran compatibilidad con ESLint 10. La plantilla se considera válida si los comandos anteriores pasan.

## Desarrollo

Requiere Node 24 o superior (`engines` en `package.json`) y pnpm en la versión de `packageManager` (con corepack). Instala dependencias y arranca el servidor:

```sh
pnpm install
pnpm dev
```

Por defecto, Nuxt sirve la aplicación en `http://localhost:3000`.

## Convenciones

- El código y los comentarios se escriben en inglés.
- La copia visible para usuarios está en español.
- Usa componentes de Nuxt UI antes de crear primitivas propias.
- Mantén el head global mínimo y centralizado.
- Preserva soporte de modo claro/oscuro cuando uses recursos de marca.
- Valida datos no confiables en los límites del sistema cuando se añadan formularios, rutas o endpoints.
- El repositorio es público: lo que identifique un servidor de producción o contenga datos reales de personas va en `docs/private/`, que no se sube.
