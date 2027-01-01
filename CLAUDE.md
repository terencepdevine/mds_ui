# MDS UI

React component library for the Mod Design System (MDS). The design sources are the Figma files **MDS.Components.Web** (components, file key `feMlcOYj2Tp2NX7c477S6V`) and **MDS.Foundation** (tokens and type styles, file key `YfLjpLJraxGAx2cLjUCpmh`).

Stack: React 18, TypeScript, SCSS (BEM), Vite library mode, `clsx` via `cn()` in [src/utils/cn.ts](src/utils/cn.ts).

## Commands

- `npm run build` runs `tsc` and then `vite build`. Run it after every change; it must pass.
- `npm run typecheck` runs `tsc --noEmit`.
- `npm run lint` runs ESLint with no warnings allowed; it must pass. Files that export components shouldn't also export hooks or constants (React Fast Refresh).
- `npx figma connect parse` checks the Code Connect files.
- `npx figma connect publish` publishes the mappings to Figma. Run it only when asked.

## Component structure

Each component has its own folder in `src/components/<Name>/`:

```
<Name>/
  <Name>.tsx         # component(s), React.forwardRef + displayName
  <Name>.types.ts    # props interfaces with JSDoc, including @default
  <Name>.scss        # BEM styles, imported by <Name>.tsx
  <Name>.figma.ts    # Figma Code Connect mapping (required)
  index.ts           # named exports of components and types
```

- Export each new component from [src/components/index.ts](src/components/index.ts) (`export * from './<Name>'`).
- Props extend the native HTML attributes of the root element and pass the rest through with `...props`.
- Merge `className` with `cn()`.
- Use named exports only, no default exports (except in `.figma.ts` files).
- Make components interactive and accessible: native `<button>` triggers, `aria-*` attributes, `:focus-visible` styles.
- Stateful components support both controlled use (`open` plus `onOpenChange`) and uncontrolled use (`defaultOpen`), using `useDisclosure` from [src/utils/useDisclosure.ts](src/utils/useDisclosure.ts).
- Components that render links take `href` and render through `useLinkComponent()` from [src/utils/linkContext.ts](src/utils/linkContext.ts), so they use the app's router via `LinkProvider`.

## Code Connect (`<Name>.figma.ts`)

Every component that maps to a Figma component needs one. Follow the format used in [Button.figma.ts](src/components/Button/Button.figma.ts) and [Accordion.figma.ts](src/components/Accordion/Accordion.figma.ts):

```ts
// url=https://www.figma.com/design/feMlcOYj2Tp2NX7c477S6V/MDS.Components.Web?node-id=<id>
// source=https://github.com/terencepdevine/mds_ui/blob/master/src/components/<Name>/<Name>.tsx
// component=<ComponentName>

import figma from "figma"

const label = figma.selectedInstance.getString("Label")
const flag = figma.selectedInstance.getBoolean("Show Icon")
const state = figma.selectedInstance.getEnum("State", { Active: true, Inactive: false })

export default {
  id: "<ComponentName>",
  imports: ['import { <ComponentName> } from "./<Name>"'],
  example: figma.code`<<ComponentName>${figma.helpers.react.renderProp("prop", flag)}>
      ${figma.helpers.react.renderChildren(label)}
    </<ComponentName>>`,
  metadata: { nestable: true },
}
```

- Point `url` at the **component or component set** node, not at a page or frame. Check with `get_metadata` or `get_context_for_code_connect`.
- Use Figma property names without their `#id` suffix (`"Headline"`, not `"Headline#94:2"`).
- Map Figma variants that only show a state (such as `State=Active`) to `default*` props, not controlled props.
- The types for the `figma` module come from [src/types/figma.d.ts](src/types/figma.d.ts), which references `@figma/code-connect/figma-types-no-require`. Don't exclude `*.figma.ts` from `tsconfig.json`; that hides the types in the editor. They are kept out of the published types by the `dts({ exclude })` setting in [vite.config.ts](vite.config.ts).

## Implementing designs from Figma

- Load the `figma-design-to-code` guidance before calling `get_design_context`.
- Figma's generated React and Tailwind code is only a reference. Convert it to SCSS with BEM and the conventions above. Never add Tailwind.
- Download every asset into `src/assets/` (icons go in `src/assets/icons/<kebab-name>.svg`) and import it. Never leave temporary `figma.com/api/mcp/asset` URLs in code. Don't edit downloaded SVGs.
- Replace the absolute positioning in generated code with flex or grid layout.

## Icons

Every icon is its own component built with `createIcon` from [src/components/Icon/Icon.tsx](src/components/Icon/Icon.tsx). Follow [IconDownload](src/components/IconDownload/IconDownload.tsx):

- Download each Figma size (sm 16, md 20, lg 24; each size is its own drawing) to `src/assets/icons/<name>-<size>.svg`, unedited.
- `IconName.tsx`: `export const IconName = createIcon("<name>", "IconName");` and import its SCSS.
- `IconName.scss`: set each size's SVG as `-webkit-mask-image` and `mask-image` on `.icon--<name>.icon--<size>`.
- Add a `.figma.ts` mapping `Size` (md is the default and maps to `undefined`), plus `index.ts` and the export in `src/components/index.ts`.
- Icons are painted with `currentColor`, so they follow the text color. Pass `color` to override, never bake a color in. Pass `label` for meaningful icons; without it they're `aria-hidden`.

## Styling and tokens

- BEM class names: `.block`, `.block__element`, `.block--modifier`. Nest them with `&` in SCSS.
- Name tokens after the Figma variables, with `/` replaced by `-`. For example, `content/primary` becomes `--content-primary`. Define them in `src/styles/tokens/_*.scss`.
- Always give `var()` a fallback that matches the Figma value: `var(--content-primary, #161619)`.
- Spacing uses `--spacing-1` to `--spacing-20` (`spacing/3` is 8px), defined in `_spacing.scss`. Map by pixel value, since older Figma components can reference outdated spacing names: `var(--spacing-3, 8px)`.
- Radius uses `--radius-xs` to `--radius-xl`, `--radius-pill` and `--radius-round`. Border and outline widths use `--border-width-xs` to `--border-width-xl` (Figma `Width/*`). Both are in `_border.scss`.
- Breakpoints are SCSS values in `src/styles/tokens/_breakpoints.scss` (s, m, l, xl, xxl), since `var()` doesn't work in `@media`. Write media queries with the mixin: `@use "../../styles/mixins/breakpoints" as *;` then `@include bp(m) { ... }`.
- Font sizes (`--font-size-2xs` to `--font-size-8xl`) use the Figma Mobile values by default and the Desktop values from `bp(m)` up.
- Text styles come from the Figma styles in MDS.Foundation (Heading/6XL to Heading/2XS, Text/XL to Text/2XS in Regular, Bold and Italic). In component SCSS, `@use "../../styles/mixins/typography" as *;` and `@include heading(m);`, `@include text(xs, bold);` or `@include text(xs, italic);`, never hand-written font declarations. Keep the Figma style name as a comment above the block (e.g. `// Heading/M`). Apps use the matching classes: `.heading-m`, `.text-xs`, `.text-xs--bold`, `.text-xs--italic`.
- The styles are defined once, in the maps in [src/styles/mixins/_typography.scss](src/styles/mixins/_typography.scss). Sizes use the font-size tokens, so they follow the Mobile/Desktop switch.
- Scrolling elements use the MDS scrollbar: `@use "../../styles/mixins/scrollbar" as *;` then `@include scrollbar;` (see [_scrollbar.scss](src/styles/mixins/_scrollbar.scss)). Apps apply it everywhere with `* { @include scrollbar; }`.
- Animate with CSS transitions, not an animation library. Match the Figma prototype (check `get_interaction_context`) and use the motion tokens in `_motion.scss`: `var(--duration-fast)` (120ms) with `var(--ease-out)` or `var(--ease-linear)`. They drop to 0 for users who prefer reduced motion. Animate open/close height with `grid-template-rows: 0fr` to `1fr`, keeping the content mounted (see Accordion).
- The library does not load fonts (Rubik for headings, Inter for body text); the app using it must.

## Git

- Commit messages are a single short line, e.g. `Add Accordion component`. No body, and no `Co-Authored-By` or other Claude attribution.
- Never commit straight to `master`. Work on a `feature/<name>` branch and push it with `-u`.
- Commit or push only when asked.
- Code Connect `source=` links point to `master`, so they only work after the branch is merged.
