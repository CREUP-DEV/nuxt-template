# Project Template - Agent Instructions

## Project Scope

This repository is a **Nuxt 4 template** for future web projects.

Primary goals:

- Keep a fast, accessible, and maintainable baseline.
- Prefer framework conventions over custom abstractions.
- Provide a clean starting point for product-specific extensions.

---

## Working Rules

- Follow these instructions before local preference or generic framework advice. `CLAUDE.md` points here.
- Commits are GPG-signed (`commit.gpgsign`); never bypass signing. Never add a `Co-Authored-By` trailer to a commit, nor a "Generated with" line to a pull request, unless `.claude/settings.json` sets `attribution.commit` (or `attribution.pr`): an agent that writes the change is the tool, not a co-author.
- Ask before any change outside the explicit request.
- This repository is public. Anything that identifies a production server (user, paths, networks, what else runs there), describes an open security weakness or carries real people's data or real email addresses goes to `docs/private/` (local only, ignored by git), never to a tracked file or a commit message. Examples and tests use `example` domains. Working reports, audits and one-off plans go to `docs/private/` too.

---

## Tech Stack

- **Framework:** Nuxt 4 + Nitro
- **UI:** Nuxt UI v4
- **Styling:** Tailwind CSS v4
- **Fonts:** `@nuxt/fonts`
- **Icons:** `@nuxt/icon` with local Iconify bundles
- **Accessibility:** `@nuxt/a11y` in development
- **Tooling:** ESLint (linting), oxfmt (formatting), strict TypeScript

> Do not assume additional services (DB, auth, CMS, i18n module, external APIs) unless they are explicitly added to the project.

---

## Repository Structure

```text
app/
  app.vue                   Global app shell, title template and Nuxt UI locale
  app.config.ts             Nuxt UI theme settings (focus rings, status colours)
  error.vue                 Error page (401, 403, 404, 5xx)
  spa-loading-template.html What client-rendered routes show until the app mounts
  assets/css/               Tailwind theme and global CSS
  components/               Reusable Vue components
  composables/              Shared Vue composables
  layouts/                  Page layouts
  pages/                    Route pages
  plugins/                  Nuxt plugins (new-version notice)
public/
  favicon.*                 Browser icons
  img/                      Public brand assets
scripts/
  verify.mjs                `pnpm verify`
.github/workflows/
  verify.yml                CI: `pnpm verify` and `pnpm build`
```

---

## Language Rules

- **Code and code comments must be in English.**
- **UI copy is currently Spanish-only.**
- If multilingual support is added later, keep the design and content structure scalable.

---

## Engineering Principles

### Keep It Simple

- Prefer the smallest clear solution that works.
- Avoid premature abstractions and unnecessary dependencies.
- Keep changes focused and easy to review.

### Prefer Nuxt UI Components

- Use Nuxt UI components first.
- Use Tailwind utilities mainly for layout and spacing.
- Keep visual consistency with the existing theme primitives.
- Prefer `@nuxt/icon`/Iconify icon names over inline SVG for common interface icons.

### Accessibility (Mandatory)

- Use semantic HTML (`header`, `nav`, `main`, `section`, `button`, etc.).
- Ensure keyboard accessibility and visible focus states.
- Provide meaningful `alt` text for informative images.
- Use ARIA attributes only when needed and keep them accurate.
- Do not rely on color alone to communicate meaning.
- Preserve skip links, route announcements, and color-mode behavior unless a replacement provides the same accessibility value.
- Keep the theme's contrast fixes: `main.css` darkens dimmed text and the status colours (700 in light mode, 400 in dark) so they pass WCAG AA, and `app.config.ts` draws a solid focus ring (Nuxt UI's is 25% opaque, under 3:1). A colour added to `ui.colors` gets an entry in `FOCUS` and `BEFORE_FOCUS`.
- Status boxes (alerts) keep their body text neutral; the colour goes on the icon, tint and ring.

### Validation and Safety

- Validate all untrusted input at boundaries (forms, query strings, route params, server endpoints).
- Never trust client-provided data implicitly.
- Keep error responses safe: avoid leaking internal details. `error.vue` never renders an error's `message` or `statusMessage`; a page that wants its own text passes it in `data.message`.

---

## Frontend Conventions

- Keep page/layout composition straightforward (`app.vue` + `layouts/default.vue` + pages).
- Use Nuxt UI primitives for app shell elements (header, main, footer, error states).
- Keep global head metadata centralized and minimal. A page sets its title with `useSeoMeta({ title })`; `app.vue`'s `titleTemplate` adds the site name.
- Preserve color-mode support when using brand assets.
- Keep route pages focused on content and composition. Move reusable behavior into composables only when it is shared or meaningfully complex.
- Do not introduce project-specific content structures, admin workflows, or external integrations into the template without an explicit requirement.

---

## Configuration Conventions

- Keep `nuxt.config.ts` limited to reusable baseline configuration.
- Do not add environment variables unless a feature requires them.
- Keep `app/assets/css/main.css` focused on theme tokens, global accessibility behavior, and genuinely shared component utilities.
- Use `app/app.config.ts` for Nuxt UI theme customization.
- Keep TypeScript strictness enabled.

---

## Formatting

oxfmt formats everything (JS, TS, Vue, Markdown, CSS, YAML, JSON) in the style the template used with Prettier (100 columns, no semicolons, single quotes, ES5 trailing commas) and sorts Tailwind classes (`sortTailwindcss`, the same order prettier-plugin-tailwindcss gave): `pnpm format` writes, `pnpm format:check` checks. ESLint no longer formats; `eslint-config-prettier` only turns off the rules that would fight oxfmt. `.oxfmtrc.json`'s `ignorePatterns` exclude generated output and `pnpm-lock.yaml`, and it leaves `package.json`'s key order alone (`sortPackageJson: false`). ESLint stays for linting until oxlint lints Vue templates (it reads only `<script>` today).

---

## Dependencies

- Versions take `^` by default. An exact version (or a held major) only for a version that breaks something concrete; the reason goes in the comment at the top of `pnpm-workspace.yaml`, since `package.json` takes no comments.
- `dependencies` is what ends up in `.output`; `devDependencies` is what only checks or builds. Add or remove a package with `pnpm add` / `pnpm remove`, so `pnpm-lock.yaml` follows (CI installs with `--frozen-lockfile`).
- Node is `engines` in `package.json` (CI runs its oldest version, and `@types/node` follows it); pnpm is `packageManager`'s, through corepack.
- A dependency with an install script must be listed in `pnpm-workspace.yaml`'s `allowBuilds`.
- Review now and then with `pnpm outdated` and `pnpm audit`.

---

## Development Workflow

Common commands:

- `pnpm install`
- `pnpm dev`
- `pnpm build`
- `pnpm preview`
- `pnpm lint`
- `pnpm lint:fix`
- `pnpm typecheck` (`nuxt typecheck`: prepare, then `vue-tsc -b`)
- `pnpm typecheck:tsc` (`vue-tsc -b --noEmit` alone, on an already prepared `.nuxt`)
- `pnpm format`
- `pnpm format:check`
- `pnpm verify`

Run this validation set before handing off implemented changes:

```sh
pnpm verify
pnpm build
```

`pnpm verify` runs `nuxt prepare`, then `typecheck:tsc`, `lint` and `format:check` side by side (`scripts/verify.mjs`; `VERIFY_SERIAL=1` runs them one at a time). A new check (tests, i18n) goes into its `STEPS`. `.github/workflows/verify.yml` runs `pnpm verify` and `pnpm build` on every pull request and push to `main`. `pnpm lint` keeps a content cache in `node_modules/.cache/eslint`.

`pnpm peers check` can report ecosystem peer warnings around ESLint 10. Treat those as informational when the validation set above succeeds.

---

## Commit Guidelines

Use Conventional Commits:

```text
feat: add public contact section
fix: correct color mode toggle behavior
docs: update setup and usage instructions
chore(deps): bump Nuxt UI patch version
refactor: simplify default layout structure
perf: reduce image payload on homepage
test: add page rendering smoke test
ci: run lint and typecheck on pull requests
```

---

## Pull Request Checklist

- Uses Nuxt UI components where applicable.
- UI copy is Spanish and consistent.
- Accessibility basics verified (keyboard, labels, alt text, contrast).
- `pnpm verify` passes (type check, lint, format check).
- Build passes (`pnpm build`).
- Documentation updated if behavior or structure changed.
