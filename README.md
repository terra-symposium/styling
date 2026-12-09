# Styling

## Overview

Terra Styling gives Terra projects a consistent set of reusable interface building blocks.

- **Features:**
  - Reusable interface controls and data tools for React and Astro.
  - Shared themes, typography, utility styles, and visual effects.
  - A Docs-powered component catalogue with live examples and API details.
  - A Tailwind preset and hue API for host application integration.

## Configuration

### Installation

### Build

```sh
pnpm install
pnpm run build
pnpm run docs:build
```

The guide content lives in [`docs/`](docs/). `@terra-symposium/docs` supplies its Astro site, navigation, search, styling, and 404 page. Run `pnpm run docs` to preview it locally or `pnpm run docs:build` to write the static site to `dist/site/`. The Components catalog shows live previews for exported component families. Agent workflows live in [`.agents/skills/`](.agents/skills/). The site is served from the domain root; reference screenshots use `/_docs/assets/...` URLs for assets copied from the content tree.

### Usage

The package exports reusable controls and surfaces, data-driven `MappedFormFields`, `FormSelect`, and `DataTable` components, and UI primitives including `Button`, `Select`, `CtxMenu`, `DropdownMenu`, `Tooltip`, `ToggleGroup`, `Input`, `Label`, `Separator`, `Spinner`, and the original Docs toolbar frame from `@terra-symposium/styling/ui`. Import `@terra-symposium/styling/global.css` once to include the shared utility classes, fonts, and global base styles. Visual effects are available separately from `@terra-symposium/styling/effects.css`. The host supplies the palette using the hue API, as the Terra Website does during server rendering. The original Tailwind preset is available as `@terra-symposium/styling/tailwind-preset` for hosts that compile additional components.

### Agent skills

UI design, styling, responsive review, and variant workflows live in [`.agents/skills/ui/`](.agents/skills/ui/SKILL.md).

## Development

### Local servers

Start the Docs development server and open it in your browser:

```sh
pnpm run docs
```

To build the Docs site and open a local production preview:

```sh
pnpm run docs:preview
```

Both servers use port `2030`; stop the active process with `Ctrl+C`.

### Checks

| Cmd                     | Checks                                        |
| ----------------------- | --------------------------------------------- |
| `pnpm run hygiene`      | Changed and untracked files                   |
| `pnpm run hygiene:all`  | Full configured Hygiene scope                 |
| `pnpm run test`         | Project test suite                            |
| `pnpm run build`        | Build output                                  |
| `pnpm run test:browser` | Playwright checks for the generated Docs site |

Run `pnpm run docs:build` before `pnpm run test:browser` to generate the site the browser checks exercise.

Quality can apply safe fixes; review the diff before committing.

### Contributing

Open a pull request against `development` and review the results of [`check.yml`](.github/workflows/check.yml) before merging. Keep unrelated changes out of the pull request.

## Repo

### Structure

- `src/components/` and `src/ui/`: reusable controls and interface components.
- `src/styles/`: global styles, themes, and visual effects.
- `src/documents/`: Docs components and document blocks.
- `src/lib/`: shared implementation helpers.
- `docs/`: project documentation.
- `tests/`: package and component validation.

### Documentation

Keep package guidance aligned with exported components and their behavior. Record consequential architecture decisions as concise, source-controlled shared project memory, including context, rationale, trade-offs, and expected consequences; link decisions from affected implementation.

## License

The repository is licensed under [Apache-2.0](LICENSE).
