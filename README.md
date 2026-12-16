# @mds/ui

React component library for the Mod Design System (MDS), built from the Figma files **MDS.Foundation** (tokens and type styles) and **MDS.Components.Web** (components).

## Usage

```tsx
import { Button, LinkProvider } from "@mds/ui";
import "@mds/ui/styles";

<LinkProvider component={RouterLink}>
  <App />
</LinkProvider>;

<Button variant="secondary" size="s">Save</Button>;
```

- **Styles:** import `@mds/ui/styles` once, before the app's own styles. It holds the tokens, typography classes and component styles. There is no global reset; the app owns its base styles.
- **Fonts:** the library doesn't load fonts. Load **Rubik** (headings) and **Inter** (body text) in the app.
- **Links:** components that render links (Button with `href`, AppHeader, Accordion, Breadcrumbs, SidebarNav) use the component given to `LinkProvider`, so they navigate with the app's router. Without a provider they render a plain `<a>`.

## Components

| Component | Figma |
| --- | --- |
| `Accordion`, `AccordionItem` | Dropdown |
| `Alert` | Alert |
| `AppHeader` (+ `Logo`, `Item`, `User`, `MenuItem`) | AppHeader |
| `Breadcrumbs` | Pagination / List |
| `Button` (`primary`, `secondary`, `tertiary`, `danger`; sizes `l`, `s`) | Button |
| `IconDownload` (built with `createIcon`) | icon / download |
| `Search` | Search |
| `SidebarNav` (+ `Section`, `Item`, `SubItem`) | Sidebar Navigation |
| `SystemHeader` | System / Header |

## Tokens and typography

All tokens are CSS custom properties named after the Figma variables (`content/primary` becomes `--content-primary`), defined in `src/styles/tokens/`:

- **Colors:** primitives (`--zinc-900`, `--blue-500`, ...) and Dark mode semantic tokens (`--content-*`, `--background-*`, `--border-*`, `--surface-l0` to `--surface-l6`).
- **Spacing:** `--spacing-1` (2px) to `--spacing-20` (120px).
- **Border:** `--radius-*` and `--border-width-*`.
- **Font sizes:** `--font-size-2xs` to `--font-size-8xl`, Mobile values by default and Desktop values from 768px.
- **Motion:** `--duration-fast` (120ms), `--duration-normal` (150ms), `--ease-out`, `--ease-linear`. Durations drop to 0 for reduced motion.
- **Breakpoints:** SCSS only (`s`, `m`, `l`, `xl`, `xxl`), used through the `bp()` mixin, since `var()` doesn't work in media queries.

Text styles: apps use the classes `.heading-6xl` to `.heading-2xs` and `.text-xl` to `.text-2xs` (with `--bold` and `--italic` modifiers). Components use the `heading()` and `text()` mixins in `src/styles/mixins/_typography.scss`.

## Development

```bash
npm install
npm run build      # tsc, then the Vite library build into dist/
npm run watch      # rebuild on change, for linked apps
npm run typecheck
npm run lint
npx figma connect parse   # check the Code Connect files
```

Conventions for components, tokens, icons, Code Connect and git are in [CLAUDE.md](CLAUDE.md).

## License

MIT
