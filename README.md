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

Install the published package and ensure the host application provides React 19 or later and React DOM 19 or later, which are peer dependencies:

```sh
pnpm add @terra-symposium/styling
```

Import the shared stylesheet once from the application entry point. It includes utility classes, base styles, fonts, and semantic color selection for server-rendered `hueStyle(hue)` palettes:

```tsx
import "@terra-symposium/styling/global.css";
```

Import visual effects separately only when using utilities such as `grain`, `animate-crt`, or `shake`:

```tsx
import "@terra-symposium/styling/effects.css";
```

### Build

```sh
pnpm install
pnpm run build
pnpm run docs:build
```

The guide content lives in [`docs/`](docs/). `@terra-symposium/docs` supplies its Astro site, navigation, search, styling, and 404 page. Run `pnpm run docs` to serve it locally or `pnpm run docs:build` to write the static site to `dist/site/`. The Components catalog shows live previews for exported component families. Agent workflows live in [`.agents/skills/`](.agents/skills/). The site is served from the domain root; reference screenshots use `/_docs/assets/...` URLs for assets copied from the content tree.

### Usage

Import UI components from `@terra-symposium/styling/ui` and hue helpers from the package root:

```tsx
import { useEffect } from "react";
import { applyHue, hueStyle } from "@terra-symposium/styling";
import { Button, Card, Input } from "@terra-symposium/styling/ui";
import "@terra-symposium/styling/global.css";

export function Example() {
	useEffect(() => {
		applyHue(220);
	}, []);

	return (
		<div style={hueStyle(220)}>
			<Card variant="primary-tonal">
				<Button variant="primary-glass">Open workspace</Button>
				<Input aria-label="Workspace name" defaultValue="Terra Symposium" />
			</Card>
		</div>
	);
}
```

`hueStyle` supplies an initial palette for server-rendered content, and `applyHue` updates it at runtime. The `./ui` entry point exports shared primitives, compositions, variants, and types. The full live catalog and component references are in the [Components guide](docs/styling/1-styling/2-components.mdx); see the [Hue guide](docs/styling/1-styling/1-hue.mdx) for scoped palettes.

Most applications can use the prebuilt stylesheet. If the host compiles additional Styling classes with Tailwind, it can extend its configuration with the optional preset:

```js
import terraStyling from "@terra-symposium/styling/tailwind-preset";

export default { presets: [terraStyling] };
```

### Agent skills

UI design, styling, responsive review, form audits, and shared variant workflows live in [`.agents/skills/ui/`](.agents/skills/ui/SKILL.md). See the docs leaf authoring notes below for generating and maintaining the component reference.

## Development

### Local servers

Use Node.js compatible with the Astro toolchain in the lockfile and the project’s pnpm version. Install dependencies and build the package with:

```sh
pnpm install --frozen-lockfile
pnpm run build
```

`pnpm run build` rebuilds `dist/`, generates TypeScript references, emits type declarations and CSS, and compiles package styles.

Start the Docs development server and open it in your browser:

```sh
pnpm run docs
```

The Docs server uses port `2030`; stop it with `Ctrl+C`. Run `pnpm run docs:build` to generate the static site.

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

### Repository map

```text
src/
  assets/fonts/       Font files and licenses
  components/ui/      Shared React primitives and variant contracts
  documents/          Editable document templates
  lib/                Hue utilities, types, and Tailwind preset
  styles/             Tokens and source stylesheets
docs/styling/          Markdown, MDX, and interactive documentation examples
scripts/               Build, Docs, and TypeScript reference generation
tests/                 Component and library checks
```

The package root exports hue utilities and `./ui` exports shared components, variants, and types. Build output and declarations are generated in `dist/`.

### Contributing

Open a pull request against `development` and review the results of [`check.yml`](.github/workflows/check.yml) before merging. Keep unrelated changes out of the pull request. Add or update the relevant guide when a public export, supported variant, default, or setup step changes; visually inspect the Docs route when presentation changes.

### Versioning

This package uses Changesets. Create a changeset for a releasable package change, then update package versions and changelogs:

```sh
pnpm changeset
pnpm version-packages
```

Review generated changeset and version updates before publishing. Publishing is a separate release action.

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
