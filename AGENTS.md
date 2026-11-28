# AGENTS.md

Guidance for coding agents working in this repository.

## Project

`main-site` is the personal portfolio at m4marvin.com: TanStack Router + Vite +
React 19, styled with Tailwind CSS v4 and shadcn-style components on Base UI
(`src/components/ui`). The design is dark-only, an "inverted zinc" theme defined
entirely in `src/styles.css`.

## Commands

- `pnpm dev` — dev server on port 3000
- `pnpm lint` — oxlint (includes the `@shadcn/lint` design-system rules)
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm build` — sitemap + Vite build + prerender meta
- `pnpm format` — oxfmt

## Lint is part of the definition of done

After making changes, run `pnpm lint` and fix all errors before you consider
the work finished. `@shadcn/lint` enforces the design system:

- `shadcn/no-raw-colors` — never use raw Tailwind palette colors
  (`text-zinc-400`, `bg-pink-500`, …). Use the theme tokens from
  `src/styles.css`: `foreground`, `muted-foreground`, `border`, `chart-1`…`chart-5`,
  `background`, `card`, `popover`, `muted`, `secondary`, `accent`,
  `destructive`, `ring`, `input`, `sidebar-*`. If a new color is genuinely
  needed, declare `--color-<name>` in `src/styles.css` first. The custom link
  class `text-link` (defined in `src/styles.css`) is the one approved exception.
- `shadcn/no-arbitrary-values` — prefer scale and token classes
  (`text-xs`, `max-w-2xl`, `ring-3`, `translate-y-10`, …). A curated set of
  arbitrary values is intentionally allowed in `.oxlintrc.json`: the editorial
  type ramp (`text-[13px]`, `tracking-[-0.02em]`, `leading-[1.35]`, …), measure
  widths (`max-w-[36em]`, …), and component formulas
  (`rounded-[min(var(--radius-md),10px)]`). Treat that allow list as governed:
  reuse it, extend it only when the design explicitly calls for a new value,
  and never use it as a blanket escape hatch.

The theme is the vocabulary: every color in TSX must map to a declared token.
The zinc ramp the tokens were sampled from: background `#09090b`, foreground
`#fafafa`, muted/secondary/popover `#18181b`, border `#27272a`,
`muted-foreground` `#a1a1aa`, `chart-2` `#d4d4d8`, `chart-5` `#3f3f46`.

## Conventions

- Components live in `src/components/ui` (primitives) and
  `src/components/sections` (page sections); routes in `src/routes`.
- Merge classes with the `cn()` helper from `@/lib/utils`.
- Respect `prefers-reduced-motion` (see `Reveal`, `DemoVideo`, `styles.css`)
  and keep motion durations on the site's ease curve (`var(--ease-out)`).
- Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` before handing work back.
